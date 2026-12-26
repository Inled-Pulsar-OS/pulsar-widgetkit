// Example 8: a widget in several languages. Guide: docs/es/projects/08-locale.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// "Saturday, 27 December" in Spanish, "Saturday, December 27" in English: the order and words change by language.
// `locale` is a language tag such as 'es' or 'en'; Intl is the standard JavaScript tool for this.
export function longDate(locale, year, month, day) {
    return new Date(year, month - 1, day).toLocaleDateString(locale, {weekday: 'long', day: 'numeric', month: 'long'});
}

// Chooses 'one' or 'other' (languages like Russian or Arabic have more forms: Intl knows them).
export function pluralForm(locale, n) {
    return new Intl.PluralRules(locale).select(n);
}

// Days left in the year after today. A year has 366 days if it is a leap year, 365 otherwise.
export function daysLeftInYear(year, dayOfYear) {
    const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return (leap ? 366 : 365) - dayOfYear;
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
        const date = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(date);
        box.add_child(note);

        const paint = () => {
            date.style = `color: ${host.theme.foreground}; font-size: ${Math.round(20 * host.a11y.textScale)}px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: ${Math.round(13 * host.a11y.textScale)}px;`;
        };

        const update = () => {
            const now = GLib.DateTime.new_now_local();
            // host.locale is the user's main language ('es', 'en', 'fr'...).
            date.text = longDate(host.locale, now.get_year(), now.get_month(), now.get_day_of_month());
            // One sentence, one text per plural form: "left_one" and "left_other" in locale/<lang>.json.
            const n = daysLeftInYear(now.get_year(), now.get_day_of_year());
            const key = `left_${pluralForm(host.locale, n)}`;
            // If the language has a form we did not write (say "few"), fall back to the "other" text.
            note.text = host.tr(key, host.tr('left_other', '%s days left this year')).replace('%s', String(n));
            box.accessible_name = `${date.text}. ${note.text}`;
        };

        host.onTheme(paint);
        paint();
        update();

        return {actor: box, refresh: update};
    },
};
