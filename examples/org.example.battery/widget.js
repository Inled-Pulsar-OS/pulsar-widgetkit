// Example 6: a widget that runs a command. Guide: docs/es/projects/06-battery.md
import Clutter from 'gi://Clutter';
import St from 'gi://St';

const DEVICE = '/org/freedesktop/UPower/devices/DisplayDevice';   // "the battery as the desktop shows it"

// `upower -i` prints lines like "    percentage:          85%" and "    state:               discharging".
// This function finds them and returns {percent, state}, or null if there is no battery data.
export function parseUpower(text) {
    const percent = /^\s*percentage:\s*([\d.,]+)\s*%/m.exec(text);
    if (!percent)
        return null;
    const state = /^\s*state:\s*(\S+)/m.exec(text);
    return {
        percent: Math.round(Number(percent[1].replace(',', '.'))),
        state: state ? state[1] : 'unknown',
    };
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
            style: 'spacing: 6px;',
        });
        const number = new St.Label({x_align: Clutter.ActorAlign.CENTER, text: '…'});
        // The bar is two rectangles side by side: the filled part and the empty part (120 px in total).
        const filled = new St.Widget({height: 8});
        const empty = new St.Widget({height: 8});
        empty.opacity = 70;                 // 0 (invisible) to 255 (solid): the empty part is faint
        const bar = new St.BoxLayout({x_align: Clutter.ActorAlign.CENTER});
        bar.add_child(filled);
        bar.add_child(empty);
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(number);
        box.add_child(bar);
        box.add_child(note);

        let reading = null;     // the last {percent, state} we understood
        let alive = true;

        const paint = () => {
            const low = reading && reading.percent <= 20 && reading.state !== 'charging';
            const color = low ? '#ff453a' : host.theme.accent;       // red only as a bonus: the text also says it
            number.style = `color: ${host.theme.foreground}; font-size: 36px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: 12px;`;
            filled.style = `background-color: ${color};`;
            empty.style = `background-color: ${host.theme.foreground};`;
            filled.width = Math.round(120 * (reading ? reading.percent : 0) / 100);
            empty.width = 120 - filled.width;
        };

        const show = () => {
            if (!reading) {
                number.text = '—';
                note.text = host.tr('noData', 'No battery data');
            } else {
                number.text = `${reading.percent}%`;
                note.text = host.tr(`state-${reading.state}`, reading.state);
            }
            box.accessible_name = `${host.tr('name', 'Battery')}: ${number.text}, ${note.text}`;
            paint();
        };

        const load = async () => {
            if (!host.exec) {
                reading = null;
                show();
                note.text = host.tr('noPermission', 'Allow running programs in Edit Widget…');
                return;
            }
            try {
                // The command is a LIST: the program first, then its arguments. No shell involved.
                const out = await host.exec(['upower', '-i', DEVICE]);
                if (!alive)
                    return;
                reading = out.status === 0 ? parseUpower(out.stdout) : null;
            } catch (e) {
                host.log('could not run upower:', e.message);
                reading = null;
            }
            if (alive)
                show();
        };

        host.onTheme(paint);
        show();
        load();

        return {
            actor: box,
            refresh() {
                load();
            },
            destroy() {
                alive = false;
            },
        };
    },
};
