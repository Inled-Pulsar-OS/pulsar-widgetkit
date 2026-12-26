// Example 5: a widget that calls a web API. Guide: docs/es/projects/05-temperature.md
import Clutter from 'gi://Clutter';
import St from 'gi://St';

// The server answers with JSON like {"current": {"temperature_2m": 2.7}, "current_units": {"temperature_2m": "°C"}}.
// This function takes that answer (already turned into an object) and returns {value, unit}, or null if it is not what we expect.
export function parseTemperature(answer) {
    const value = answer?.current?.temperature_2m;
    if (typeof value !== 'number' || !Number.isFinite(value))
        return null;
    return {value, unit: answer?.current_units?.temperature_2m ?? '°C'};
}

export function buildUrl(latitude, longitude) {
    return 'https://api.open-meteo.com/v1/forecast' +
        `?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current=temperature_2m`;
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const place = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const number = new St.Label({x_align: Clutter.ActorAlign.CENTER, text: '…'});
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(place);
        box.add_child(number);
        box.add_child(note);

        const paint = () => {
            place.style = `color: ${host.theme.foreground}; font-size: 14px; font-weight: 700;`;
            number.style = `color: ${host.theme.foreground}; font-size: 40px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: 11px;`;
        };

        let alive = true;           // becomes false in destroy(): an answer that arrives late must not touch dead actors
        let busy = false;           // do not start a second request while one is still on its way

        const show = (big, small) => {
            number.text = big;
            note.text = small;
            box.accessible_name = `${place.text}: ${big} ${small}`;
        };

        const load = async () => {
            place.text = host.settings.get('place');
            // If the permission is not declared or not allowed yet, host.http does not exist. Say so instead of failing.
            if (!host.http) {
                show('—', host.tr('noPermission', 'Allow network access in Edit Widget…'));
                return;
            }
            if (busy)
                return;
            busy = true;
            try {
                const res = await host.http.get(buildUrl(host.settings.get('latitude'), host.settings.get('longitude')));
                if (!alive)
                    return;
                if (!res.ok)
                    throw new Error(`HTTP ${res.status}`);
                const t = parseTemperature(res.json());
                if (!t)
                    throw new Error('unexpected answer');
                show(`${Math.round(t.value)}${t.unit}`, 'Open-Meteo');
            } catch (e) {
                host.log('could not load the temperature:', e.message);
                if (alive)
                    show('—', host.tr('offline', 'No data right now'));
            } finally {
                busy = false;
            }
        };

        const off = host.settings.onChange(() => load());
        host.onTheme(paint);
        paint();
        load();

        return {
            actor: box,
            refresh() {
                load();             // we do not wait for the answer: refresh() must return quickly
            },
            destroy() {
                alive = false;
                off();
            },
        };
    },
};
