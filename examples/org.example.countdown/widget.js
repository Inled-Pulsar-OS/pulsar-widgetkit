// Example 4: a widget with settings. Guide: docs/es/projects/04-countdown.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

const DAY_MS = 24 * 60 * 60 * 1000;

// 'YYYY-MM-DD' -> milliseconds (UTC) or NaN. It also rejects dates that do not exist, like 2027-02-31.
function parseDate(text) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text).trim());
    if (!m)
        return NaN;
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const ms = Date.UTC(y, mo - 1, d);
    const back = new Date(ms);
    return back.getUTCFullYear() === y && back.getUTCMonth() === mo - 1 && back.getUTCDate() === d ? ms : NaN;
}

// Days from `today` to `target` (negative = already passed), or null if a date is not valid.
export function daysUntil(today, target) {
    const a = parseDate(today);
    const b = parseDate(target);
    if (Number.isNaN(a) || Number.isNaN(b))
        return null;
    return Math.round((b - a) / DAY_MS);
}

// What to show for a number of days and a unit ('days' or 'weeks'): {value, unit}
export function amount(days, unit) {
    const n = Math.abs(days);
    return unit === 'weeks' ? {value: Math.floor(n / 7), unit: 'weeks'} : {value: n, unit: 'days'};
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
        const title = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const number = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(title);
        box.add_child(number);
        box.add_child(note);

        const paint = () => {
            const scale = host.settings.get('scale') / 100;
            title.style = `color: ${host.theme.foreground}; font-size: 14px; font-weight: 700;`;
            number.style = `color: ${host.settings.get('color')}; font-size: ${Math.round(44 * scale)}px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: 12px;`;
        };

        const update = () => {
            const date = host.settings.get('date');
            title.text = host.settings.get('title') || host.tr('untitled', 'Countdown');
            const days = daysUntil(GLib.DateTime.new_now_local().format('%Y-%m-%d'), date);
            if (days === null) {
                // The user typed something that is not a date: say so, kindly.
                number.text = '?';
                note.text = host.tr('invalid', 'Use the format YYYY-MM-DD');
            } else {
                const {value, unit} = amount(days, host.settings.get('unit'));
                number.text = String(value);
                const word = host.tr(unit, unit);
                note.text = days < 0 ? host.tr('ago', '%s ago').replace('%s', word) : word;
                if (host.settings.get('showDate'))
                    note.text += ` · ${date}`;
            }
            box.accessible_name = `${title.text}: ${number.text} ${note.text}`;
        };

        // The user edited a setting in Edit Widget…: repaint and recompute. `off` stops listening.
        const off = host.settings.onChange(() => {
            paint();
            update();
        });
        host.onTheme(paint);
        paint();
        update();

        return {
            actor: box,
            refresh: update,
            destroy() {
                off();
            },
        };
    },
};
