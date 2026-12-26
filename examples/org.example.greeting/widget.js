// Example 2: a greeting that depends on the hour. Guide: docs/es/projects/02-greeting.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// Which part of the day is it? `hour` is a whole number from 0 to 23.
// Returns the KEY of the text (the words themselves live in locale/<lang>.json).
export function partOfDay(hour) {
    if (hour >= 6 && hour < 12)
        return 'morning';
    if (hour >= 12 && hour < 20)
        return 'afternoon';
    return 'night';                         // from 20:00 to 05:59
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
        const greeting = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const clock = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(greeting);
        box.add_child(clock);

        const paint = () => {
            greeting.style = `color: ${host.theme.foreground}; font-size: 22px; font-weight: 700;`;
            clock.style = `color: ${host.theme.foreground}; font-size: 14px;`;
        };

        const update = () => {
            const now = GLib.DateTime.new_now_local();
            const key = partOfDay(now.get_hour());
            // host.tr(key, fallback): the text of `key` in the user's language, or `fallback` if it is missing.
            greeting.text = host.tr(key, 'Hello');
            clock.text = now.format('%H:%M');
            box.accessible_name = greeting.text;            // what a screen reader says
        };

        host.onTheme(paint);
        paint();
        update();

        return {actor: box, refresh: update};
    },
};
