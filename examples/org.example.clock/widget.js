// Example 1: a simple clock. Guide: docs/es/projects/01-clock.md (English: docs/en/projects/01-clock.md)
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// A "pure" function: same input, same output, it touches nothing else. That makes it easy to test.
export function timeText(now) {
    return now.format('%H:%M');             // 09:05, 18:30...
}

export default {
    create(host) {
        // The actor: a text label centred in the card.
        const label = new St.Label({
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });

        // Colour and size. The host gives us the colours: never hard-code them.
        const paint = () => {
            const side = Math.min(host.size[0], host.size[1]);
            label.style = `color: ${host.theme.foreground}; font-size: ${Math.round(side / 3)}px; font-weight: 700;`;
        };

        // Write the current time into the label.
        const update = () => {
            label.text = timeText(GLib.DateTime.new_now_local());
        };

        host.onTheme(paint);                // light/dark changed: repaint
        host.onResize(paint);               // the card changed size: repaint
        paint();
        update();

        return {
            actor: label,                   // what the host puts inside the card
            refresh: update,                // the host calls this every `refreshInterval` seconds
        };
    },
};
