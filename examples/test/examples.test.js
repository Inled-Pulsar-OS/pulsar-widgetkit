// Tests of the example widgets in examples/. Run it with examples/check.sh (or: gjs -m examples/test/examples.test.js).
//
// Three layers, none of which starts GNOME Shell or opens a window:
//   1. the PURE functions each widget exports (dates, parsing...), against exact values;
//   2. each widget's create/refresh/destroy against a FAKE `host` built from its manifest and a stand-in for St/Clutter,
//      reading back the text it would draw;
//   3. if the Pulsar-Liquid-Glass sources are next to this repository (or PULSAR_LIQUID_GLASS points to them), the same
//      widgets through the REAL host code (loader, settings, storage, permissions) with stand-ins only for St/Clutter.
// What none of them can tell you is how the widget LOOKS: that is for your own desktop (docs/testing.md).
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import System from 'system';

const here = GLib.path_get_dirname(import.meta.url.replace('file://', ''));
const root = GLib.path_get_dirname(here);                  // .../examples
const MOCK = `${here}/mock`;

let passed = 0;
const failures = [];
const check = (cond, msg) => {
    if (cond) {
        passed++;
    } else {
        failures.push(msg);
        print(`  FAIL: ${msg}`);
    }
};
const eq = (got, want, msg) => check(JSON.stringify(got) === JSON.stringify(want), `${msg} (got ${JSON.stringify(got)}, want ${JSON.stringify(want)})`);
const section = name => print(`-- ${name}`);
const settle = async () => {
    for (let i = 0; i < 8; i++)
        await null;
};

// ------------------------------------------------------------------ helpers
const read = path => new TextDecoder().decode(GLib.file_get_contents(path)[1]);
const readJson = path => JSON.parse(read(path));
const exampleIds = () => {
    const out = [];
    const en = Gio.File.new_for_path(root).enumerate_children('standard::name', Gio.FileQueryInfoFlags.NONE, null);
    for (let i = en.next_file(null); i; i = en.next_file(null)) {
        if (i.get_name().startsWith('org.example.'))
            out.push(i.get_name());
    }
    return out.sort();
};

// Copies a widget folder to `dest`, pointing its gi://St and gi://Clutter imports at the stand-ins (GLib stays real).
function stage(srcDir, dest) {
    GLib.mkdir_with_parents(dest, 0o755);
    const en = Gio.File.new_for_path(srcDir).enumerate_children('standard::name,standard::type', Gio.FileQueryInfoFlags.NONE, null);
    for (let i = en.next_file(null); i; i = en.next_file(null)) {
        const name = i.get_name();
        const from = `${srcDir}/${name}`;
        if (i.get_file_type() === Gio.FileType.DIRECTORY) {
            stage(from, `${dest}/${name}`);
        } else if (name === 'widget.js') {
            const src = read(from).replaceAll("'gi://St'", `'file://${MOCK}/St.js'`).replaceAll("'gi://Clutter'", `'file://${MOCK}/Clutter.js'`);
            GLib.file_set_contents(`${dest}/${name}`, src);
        } else {
            GLib.file_set_contents(`${dest}/${name}`, GLib.file_get_contents(from)[1]);
        }
    }
}

const work = GLib.dir_make_tmp('pw-examples-XXXXXX');
const modules = {};
async function load(id) {
    if (!modules[id]) {
        stage(`${root}/${id}`, `${work}/mod/${id}`);
        modules[id] = await import(`file://${work}/mod/${id}/widget.js`);
    }
    return modules[id];
}

// A fake `host` as documented in docs/host-api.md. Only what the examples touch.
function fakeHost(id, {lang = 'en', settings = {}, size, kind = 'desktop', storage = new Map(), http, exec} = {}) {
    const manifest = readJson(`${root}/${id}/widget.json`);
    const defs = manifest.settings ?? [];
    const values = Object.fromEntries(defs.map(d => [d.key, d.default]));
    Object.assign(values, settings);
    let strings = {};
    for (const l of [lang, 'en']) {
        const p = `${root}/${id}/locale/${l}.json`;
        if (GLib.file_test(p, GLib.FileTest.IS_REGULAR)) {
            strings = readJson(p);
            break;
        }
    }
    const defaultSize = kind === 'nc' ? [146, 146] : (manifest.hosts.desktop.size);
    const callbacks = {theme: [], resize: [], settings: []};
    const logs = [];
    const host = {
        api: {major: 2, minor: 0}, id, version: manifest.version, kind,
        size: size ?? defaultSize,
        theme: {foreground: 'rgba(255, 255, 255, 1)', background: 'rgba(0, 0, 0, 0)', dark: true, accent: 'rgba(255, 159, 10, 1)'},
        a11y: {reducedMotion: false, textScale: 1, highContrast: false},
        locale: lang, languages: [lang],
        tr: (key, fallback) => strings[key] ?? fallback ?? key,
        onTheme: cb => callbacks.theme.push(cb),
        onResize: cb => callbacks.resize.push(cb),
        settings: {
            get: key => values[key],
            set: (key, value) => {
                values[key] = value;
                callbacks.settings.forEach(cb => cb(key, value, {...values}));
            },
            onChange: cb => {
                callbacks.settings.push(cb);
                return () => callbacks.settings.splice(callbacks.settings.indexOf(cb), 1);
            },
        },
        storage: {
            get: (key, fallback) => (storage.has(key) ? storage.get(key) : fallback),
            set: (key, value) => storage.set(key, value),
        },
        log: (...a) => logs.push(a.join(' ')),
        ...(http ? {http} : {}),
        ...(exec ? {exec} : {}),
    };
    return {host, callbacks, logs, storage, values};
}

const dt = (y, mo, d, h = 0, mi = 0) => GLib.DateTime.new_local(y, mo, d, h, mi, 0);
const jsonAnswer = obj => ({status: 200, ok: true, text: JSON.stringify(obj), json: () => obj, header: () => null});

// ------------------------------------------------------------------ 1. pure functions
section('pure functions');
{
    const clock = await load('org.example.clock');
    eq(clock.timeText(dt(2026, 12, 27, 9, 5)), '09:05', 'clock: 09:05');
    eq(clock.timeText(dt(2026, 12, 27, 18, 30)), '18:30', 'clock: 18:30');

    const g = await load('org.example.greeting');
    eq([5, 6, 11, 12, 19, 20, 23, 0].map(g.partOfDay), ['night', 'morning', 'morning', 'afternoon', 'afternoon', 'night', 'night', 'night'], 'greeting: parts of the day');

    const c = await load('org.example.counter');
    eq(c.daysBetween('2026-12-20', '2026-12-27'), 7, 'counter: a week');
    eq(c.daysBetween('2028-02-28', '2028-03-01'), 2, 'counter: leap year');
    eq(c.daysBetween('2026-12-27', '2026-12-27'), 0, 'counter: same day');
    eq(c.daysBetween('mañana', '2026-12-27'), null, 'counter: not a date');

    const cd = await load('org.example.countdown');
    eq(cd.daysUntil('2026-12-27', '2027-01-01'), 5, 'countdown: 5 days');
    eq(cd.daysUntil('2026-12-27', '2026-12-24'), -3, 'countdown: passed');
    eq(cd.daysUntil('2026-12-27', '2027-02-31'), null, 'countdown: 31 February does not exist');
    eq(cd.daysUntil('2026-12-27', ' 2027-06-30 '), 185, 'countdown: spaces are tolerated');
    eq(cd.daysUntil('2026-12-27', ''), null, 'countdown: empty');
    eq(cd.amount(15, 'weeks'), {value: 2, unit: 'weeks'}, 'countdown: weeks');
    eq(cd.amount(-3, 'days'), {value: 3, unit: 'days'}, 'countdown: absolute value');

    const t = await load('org.example.temperature');
    eq(t.parseTemperature({current: {temperature_2m: 2.7}, current_units: {temperature_2m: '°C'}}), {value: 2.7, unit: '°C'}, 'temperature: parse');
    eq(t.parseTemperature({current: {temperature_2m: -4}}), {value: -4, unit: '°C'}, 'temperature: default unit');
    eq([t.parseTemperature(null), t.parseTemperature({}), t.parseTemperature({current: {temperature_2m: '2'}})], [null, null, null], 'temperature: garbage');
    eq(t.buildUrl(40.42, -3.7), 'https://api.open-meteo.com/v1/forecast?latitude=40.42&longitude=-3.7&current=temperature_2m', 'temperature: URL');

    const b = await load('org.example.battery');
    eq(b.parseUpower('  power supply:         yes\n    state:               discharging\n    time to empty:       20,8 days\n    percentage:          85%\n'),
        {percent: 85, state: 'discharging'}, 'battery: parse upower output');
    eq(b.parseUpower('percentage: 55,5%\nstate: charging'), {percent: 56, state: 'charging'}, 'battery: decimal comma');
    eq([b.parseUpower(''), b.parseUpower('state: charging')], [null, null], 'battery: no data');

    const s = await load('org.example.sizes');
    eq([s.layoutFor(160, 160), s.layoutFor(280, 150), s.layoutFor(280, 280), s.layoutFor(146, 146), s.layoutFor(301, 146)],
        ['small', 'wide', 'tall', 'small', 'wide'], 'sizes: layouts, including the two Notification Centre sizes');

    const l = await load('org.example.locale');
    check(/domingo/i.test(l.longDate('es', 2026, 12, 27)) && /diciembre/.test(l.longDate('es', 2026, 12, 27)), `locale: Spanish date (${l.longDate('es', 2026, 12, 27)})`);
    check(/Sunday/.test(l.longDate('en', 2026, 12, 27)) && /December/.test(l.longDate('en', 2026, 12, 27)), `locale: English date (${l.longDate('en', 2026, 12, 27)})`);
    eq([l.pluralForm('es', 1), l.pluralForm('es', 2), l.pluralForm('en', 1), l.pluralForm('ar', 3)], ['one', 'other', 'one', 'few'], 'locale: plural forms');
    eq([l.daysLeftInYear(2026, 361), l.daysLeftInYear(2028, 60)], [4, 306], 'locale: days left (normal and leap year)');
}

// ------------------------------------------------------------------ 2. widgets against a fake host
section('widgets against a fake host');
{
    const make = async (id, opts) => {
        const mod = await load(id);
        const fake = fakeHost(id, opts);
        const inst = mod.default.create(fake.host);
        check(inst && inst.actor, `${id}: create() returns an actor`);
        return {mod, fake, inst};
    };

    // clock
    {
        const {fake, inst} = await make('org.example.clock');
        check(/^\d\d:\d\d$/.test(inst.actor.text), `clock: shows HH:MM (${inst.actor.text})`);
        check(inst.actor.style.includes(fake.host.theme.foreground), 'clock: uses the theme colour');
        const before = inst.actor.style;
        fake.host.size = [400, 300];
        fake.callbacks.resize.forEach(cb => cb(fake.host.size));
        check(inst.actor.style !== before, 'clock: the font grows when the card is resized');
        inst.actor.text = 'x';
        inst.refresh();
        check(/^\d\d:\d\d$/.test(inst.actor.text), 'clock: refresh() rewrites the time');
    }

    // greeting
    for (const [lang, words] of [['en', /Good (morning|afternoon|night)/], ['es', /Buenos días|Buenas (tardes|noches)/]]) {
        const {inst} = await make('org.example.greeting', {lang});
        check(words.test(inst.actor.children[0].text), `greeting (${lang}): ${inst.actor.children[0].text}`);
        check(inst.actor.accessible_name === inst.actor.children[0].text, `greeting (${lang}): accessible name`);
    }

    // counter: remembers across "restarts"
    {
        const storage = new Map();
        const first = await make('org.example.counter', {storage});
        check(first.inst.actor.allText().includes('started 1 times'), `counter: first start (${first.inst.actor.allText()})`);
        const second = await make('org.example.counter', {storage, lang: 'es'});
        check(second.inst.actor.allText().includes('arrancado 2 veces'), `counter: second start remembers (${second.inst.actor.allText()})`);
        eq(second.inst.actor.children[0].text, '0', 'counter: day 0 today');
        storage.set('since', '2026-01-01');
        const third = await make('org.example.counter', {storage});
        check(Number(third.inst.actor.children[0].text) > 300, 'counter: counts days from the stored date');
    }

    // countdown: settings
    {
        const {fake, inst} = await make('org.example.countdown', {settings: {date: '2999-01-01', title: 'Far away'}});
        const texts = () => inst.actor.children.map(c => c.text);
        eq(texts()[0], 'Far away', 'countdown: title');
        check(Number(texts()[1]) > 1000 && texts()[2].startsWith('days · 2999-01-01'), `countdown: ${texts()}`);
        fake.host.settings.set('showDate', false);
        eq(texts()[2], 'days', 'countdown: a setting change repaints');
        fake.host.settings.set('unit', 'weeks');
        check(texts()[2] === 'weeks' && Number(texts()[1]) > 100, `countdown: weeks (${texts()})`);
        fake.host.settings.set('date', 'soon');
        eq([texts()[1], texts()[2]], ['?', 'Use the format YYYY-MM-DD'], 'countdown: invalid date is explained');
        fake.host.settings.set('date', '2000-01-01');
        check(texts()[2].startsWith('weeks') || texts()[2].includes('ago'), `countdown: past dates say "ago" (${texts()[2]})`);
        fake.host.settings.set('title', '');
        eq(texts()[0], 'Countdown', 'countdown: empty title falls back to the translated name');
        inst.destroy();
        check(fake.callbacks.settings.length === 0, 'countdown: destroy() stops listening to settings');
    }

    // temperature: web API
    {
        let calls = [];
        let answer = jsonAnswer({current: {temperature_2m: 2.7}, current_units: {temperature_2m: '°C'}});
        const http = {get: async url => {
            calls.push(url);
            return typeof answer === 'function' ? answer() : answer;
        }};
        const {fake, inst} = await make('org.example.temperature', {http});
        await settle();
        const texts = () => inst.actor.children.map(c => c.text);
        eq(texts(), ['Madrid', '3°C', 'Open-Meteo'], 'temperature: shows the answer');
        eq(calls[0], 'https://api.open-meteo.com/v1/forecast?latitude=40.42&longitude=-3.7&current=temperature_2m', 'temperature: asks the declared host');
        answer = {status: 500, ok: false, text: '', json: () => ({}), header: () => null};
        inst.refresh();
        await settle();
        eq(texts().slice(1), ['—', 'No data right now'], 'temperature: HTTP error is shown kindly');
        check(fake.logs.some(l => l.includes('HTTP 500')), 'temperature: the error goes to the log');
        answer = () => {
            throw new Error('host.http: timeout');
        };
        inst.refresh();
        await settle();
        eq(texts()[2], 'No data right now', 'temperature: an exception does not escape');
        fake.host.settings.set('place', 'Sevilla');
        await settle();
        eq(texts()[0], 'Sevilla', 'temperature: changing a setting reloads');
        // a late answer after destroy() must not touch anything
        let release;
        answer = () => new Promise(resolve => (release = () => resolve(jsonAnswer({current: {temperature_2m: 30}}))));
        inst.refresh();
        await settle();
        inst.destroy();
        const frozen = texts();
        release();
        await settle();
        eq(texts(), frozen, 'temperature: a late answer after destroy() is ignored');
        // permission missing: no host.http
        const none = await make('org.example.temperature', {lang: 'es'});
        await settle();
        check(none.inst.actor.children[2].text.includes('Permite el acceso a la red'), 'temperature: explains the missing permission');
    }

    // battery: exec
    {
        let out = {status: 0, stdout: '    state:               discharging\n    percentage:          18%\n', stderr: ''};
        let argvSeen = null;
        const exec = async argv => {
            argvSeen = argv;
            if (out instanceof Error)
                throw out;
            return out;
        };
        const {inst} = await make('org.example.battery', {exec});
        await settle();
        const [number, bar, note] = inst.actor.children;
        eq([number.text, note.text], ['18%', 'On battery'], 'battery: percentage and state');
        eq(argvSeen, ['upower', '-i', '/org/freedesktop/UPower/devices/DisplayDevice'], 'battery: the command is a list, no shell');
        eq([bar.children[0].width, bar.children[1].width], [22, 98], 'battery: bar widths add up to 120');
        check(bar.children[0].style.includes('#ff453a'), 'battery: low level is red');
        out = {status: 0, stdout: 'state: charging\npercentage: 18%', stderr: ''};
        inst.refresh();
        await settle();
        check(note.text === 'Charging' && !bar.children[0].style.includes('#ff453a'), 'battery: charging is not red');
        out = new Error('host.exec: upower timed out after 10 s');
        inst.refresh();
        await settle();
        eq([number.text, note.text], ['—', 'No battery data'], 'battery: failure is shown kindly');
        out = {status: 1, stdout: '', stderr: 'boom'};
        inst.refresh();
        await settle();
        eq(number.text, '—', 'battery: non-zero exit status');
        const none = await make('org.example.battery', {lang: 'es'});
        await settle();
        check(none.inst.actor.children[2].text.includes('Permite ejecutar programas'), 'battery: explains the missing permission');
    }

    // sizes
    {
        const {fake, inst} = await make('org.example.sizes', {size: [160, 160]});
        const [time, date, week] = inst.actor.children;
        eq([date.visible, week.visible], [false, false], 'sizes: small shows only the time');
        fake.host.size = [280, 150];
        fake.callbacks.resize.forEach(cb => cb(fake.host.size));
        eq([date.visible, week.visible, inst.actor.orientation], [true, false, 0], 'sizes: wide is horizontal with the date');
        fake.host.size = [280, 280];
        fake.callbacks.resize.forEach(cb => cb(fake.host.size));
        eq([date.visible, week.visible, inst.actor.orientation], [true, true, 1], 'sizes: tall is vertical with the week');
        check(/^\d\d:\d\d$/.test(time.text) && /^\d\d\/\d\d\/\d{4}$/.test(date.text) && /^Week \d+$/.test(week.text), `sizes: texts (${inst.actor.allText()})`);
        const nc = await make('org.example.sizes', {kind: 'nc', size: [301, 146]});
        eq(nc.inst.actor.orientation, 0, 'sizes: the full-width Notification Centre card is horizontal');
    }

    // locale
    {
        const es = await make('org.example.locale', {lang: 'es'});
        check(/diciembre|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre/.test(es.inst.actor.children[0].text) &&
            /^Quedan?\s\d+ días? de este año$/.test(es.inst.actor.children[1].text), `locale (es): ${es.inst.actor.allText()}`);
        const en = await make('org.example.locale', {lang: 'en'});
        check(/^\d+ days? left this year$/.test(en.inst.actor.children[1].text), `locale (en): ${en.inst.actor.allText()}`);
        const ar = await make('org.example.locale', {lang: 'ar'});
        check(ar.inst.actor.children[1].text.length > 0, 'locale (ar): a language without our file falls back to English texts');
    }

    // the template, so the tutorial and the code cannot drift apart
    {
        const tpl = GLib.build_filenamev([GLib.path_get_dirname(root), 'templates', 'hello-widget', 'org.example.hello']);
        stage(tpl, `${work}/mod/org.example.hello`);
        const mod = await import(`file://${work}/mod/org.example.hello/widget.js`);
        const manifest = readJson(`${tpl}/widget.json`);
        const values = Object.fromEntries(manifest.settings.map(s => [s.key, s.default]));
        const store = new Map();
        const host = {
            kind: 'desktop', size: [200, 140], theme: {foreground: 'white', accent: 'orange'},
            tr: (k, f) => ({launches: 'Started %s times'})[k] ?? f ?? k,
            onTheme() {}, onResize() {},
            settings: {get: k => values[k], onChange: () => () => {}},
            storage: {get: (k, f) => (store.has(k) ? store.get(k) : f), set: (k, v) => store.set(k, v)},
        };
        const inst = mod.default.create(host);
        const [greeting, clock, counter] = inst.actor.children;
        check(greeting.text === 'Hello' && /^\d\d:\d\d$/.test(clock.text) && counter.text === 'Started 1 times', `template: ${inst.actor.allText()}`);
    }
}

// ------------------------------------------------------------------ 3. through the real host code
section('through the real host (Pulsar-Liquid-Glass), if present');
{
    const candidates = [GLib.getenv('PULSAR_LIQUID_GLASS'), `${root}/../../Pulsar-Liquid-Glass`].filter(Boolean);
    const lg = candidates.find(c => GLib.file_test(`${c}/macos/lib/widgetkit.js`, GLib.FileTest.IS_REGULAR));
    const dataHome = GLib.get_user_data_dir();
    const isTemp = dataHome.startsWith(GLib.get_tmp_dir()) || GLib.getenv('PULSAR_EXAMPLES_ALLOW_XDG') === '1';
    if (!lg) {
        print('   skipped: Pulsar-Liquid-Glass sources not found (set PULSAR_LIQUID_GLASS to run this layer)');
    } else if (!isTemp) {
        print('   skipped: XDG_DATA_HOME is not a temporary directory (run through examples/check.sh)');
    } else {
        const Kit = await import(`file://${GLib.canonicalize_filename(lg, '/')}/macos/lib/widgetkit.js`);
        const pkgRoot = `${dataHome}/pulsar-widgets`;
        for (const id of exampleIds())
            stage(`${root}/${id}`, `${pkgRoot}/${id}`);
        const found = Kit.scanWidgets();
        // (a machine may also have system widgets installed under /usr/share/pulsar-widgets: ignore those)
        eq([...found.keys()].filter(k => k.startsWith('org.example.')).sort(), exampleIds(), 'real host: scanWidgets accepts every example');
        const theme = {foreground: 'rgba(255, 255, 255, 1)', background: 'rgba(0, 0, 0, 0)', dark: true, accent: 'rgba(255, 159, 10, 1)'};

        const run = async (id, kind = 'desktop', size) => {
            const entry = found.get(id);
            const rt = new Kit.PluginRuntime(entry, {kind, size: size ?? (kind === 'nc' ? [146, 146] : entry.desktopSize), theme});
            const actor = await rt.load();
            check(actor && !rt.failed, `real host: ${id} loads (${kind})`);
            return {rt, actor, entry};
        };

        for (const id of exampleIds()) {
            const {rt, actor} = await run(id);
            await settle();
            check(actor.allText().length > 0, `real host: ${id} draws text (${actor.allText()})`);
            rt.refresh(true);
            rt.destroy();
        }
        for (const id of ['org.example.clock', 'org.example.sizes', 'org.example.countdown']) {
            const {rt} = await run(id, 'nc');
            rt.destroy();
        }

        // Permissions: without consent the mediated APIs do not exist; with consent they do.
        {
            const {rt, actor} = await run('org.example.battery');
            await settle();
            check(actor.children[2].text === 'Allow running programs in Edit Widget…', `real host: without consent host.exec is absent (${actor.children[2].text})`);
            rt.destroy();
            Kit.writeConsent(found.get('org.example.battery'), ['exec:upower'], 'test');
            // a fake `upower` first in PATH, so the test does not depend on the machine it runs on
            const bin = `${work}/bin`;
            GLib.mkdir_with_parents(bin, 0o755);
            GLib.file_set_contents(`${bin}/upower`, '#!/bin/sh\necho "    state:               charging"\necho "    percentage:          64%"\n');
            GLib.chmod(`${bin}/upower`, 0o755);
            GLib.setenv('PATH', `${bin}:${GLib.getenv('PATH')}`, true);
            const again = await run('org.example.battery');
            for (let i = 0; i < 40 && again.actor.children[0].text === '—'; i++)
                await new Promise(r => GLib.timeout_add(GLib.PRIORITY_DEFAULT, 50, () => (r(), GLib.SOURCE_REMOVE)));
            eq([again.actor.children[0].text, again.actor.children[2].text], ['64%', 'Charging'], 'real host: with consent host.exec runs upower');
            again.rt.destroy();
        }
        {
            const {rt, actor} = await run('org.example.temperature');
            await settle();
            check(actor.children[2].text.startsWith('Allow network access'), `real host: without consent host.http is absent (${actor.children[2].text})`);
            rt.destroy();
        }
    }
}

GLib.spawn_command_line_sync(`rm -rf ${GLib.shell_quote(work)}`);
print(`${passed} checks passed, ${failures.length} failed`);
if (failures.length)
    System.exit(1);
