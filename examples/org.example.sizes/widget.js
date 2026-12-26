// Example 7: one widget, several sizes. Guide: docs/es/projects/07-sizes.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// Which layout fits a card of width x height pixels?
//   'small' : only the time        'wide'  : time and date side by side        'tall' : time, date and week
export function layoutFor(width, height) {
    if (height >= 240)
        return 'tall';
    if (width >= 240 && height < 200)
        return 'wide';
    return 'small';
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const time = new St.Label({y_align: Clutter.ActorAlign.CENTER});
        const date = new St.Label({y_align: Clutter.ActorAlign.CENTER});
        const week = new St.Label({y_align: Clutter.ActorAlign.CENTER});
        box.add_child(time);
        box.add_child(date);
        box.add_child(week);

        // Build the layout ONCE and only show/hide pieces afterwards: cheaper than rebuilding actors.
        const arrange = () => {
            const layout = layoutFor(host.size[0], host.size[1]);
            const vertical = layout !== 'wide';
            box.orientation = vertical ? Clutter.Orientation.VERTICAL : Clutter.Orientation.HORIZONTAL;
            date.visible = layout !== 'small';
            week.visible = layout === 'tall';
            const fg = host.theme.foreground;
            const gap = vertical ? 'spacing: 6px;' : 'spacing: 18px;';
            box.style = gap;
            time.style = `color: ${fg}; font-size: ${layout === 'small' ? 34 : 46}px; font-weight: 700;`;
            date.style = `color: ${fg}; font-size: 16px;`;
            week.style = `color: ${fg}; font-size: 13px;`;
            time.x_align = date.x_align = week.x_align = vertical ? Clutter.ActorAlign.CENTER : Clutter.ActorAlign.START;
        };

        const update = () => {
            const now = GLib.DateTime.new_now_local();
            time.text = now.format('%H:%M');
            date.text = now.format('%d/%m/%Y');
            week.text = `${host.tr('week', 'Week')} ${now.get_week_of_year()}`;
            box.accessible_name = `${time.text}, ${date.text}`;
        };

        // The host calls onResize with the new [width, height] when the user picks another size.
        host.onResize(arrange);
        host.onTheme(arrange);
        arrange();
        update();

        return {actor: box, refresh: update};
    },
};
