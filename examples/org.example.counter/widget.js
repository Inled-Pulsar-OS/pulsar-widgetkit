// Example 3: a counter that remembers. Guide: docs/es/projects/03-counter.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

const DAY_MS = 24 * 60 * 60 * 1000;

// Whole days between two dates written as 'YYYY-MM-DD'. Returns null if either is not a valid date.
export function daysBetween(from, to) {
    const parse = text => {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text));
        if (!m)
            return NaN;
        return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    };
    const a = parse(from);
    const b = parse(to);
    if (Number.isNaN(a) || Number.isNaN(b))
        return null;
    return Math.round((b - a) / DAY_MS);
}

export default {
    create(host) {
        const today = () => GLib.DateTime.new_now_local().format('%Y-%m-%d');

        // host.storage: a drawer only this widget can open. It survives restarts.
        // get(key, fallback) gives `fallback` the first time, when nothing was saved yet.
        const since = host.storage.get('since', null) ?? today();
        host.storage.set('since', since);
        const starts = host.storage.get('starts', 0) + 1;
        host.storage.set('starts', starts);

        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const big = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const small = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(big);
        box.add_child(small);

        const paint = () => {
            big.style = `color: ${host.theme.accent}; font-size: 44px; font-weight: 700;`;
            small.style = `color: ${host.theme.foreground}; font-size: 13px;`;
        };

        const update = () => {
            const days = daysBetween(since, today()) ?? 0;
            big.text = String(days);
            small.text = host.tr('caption', 'days together') + ' · ' + host.tr('starts', 'started %s times').replace('%s', String(starts));
            box.accessible_name = `${big.text} ${host.tr('caption', 'days together')}`;
        };

        host.onTheme(paint);
        paint();
        update();

        return {actor: box, refresh: update};
    },
};
