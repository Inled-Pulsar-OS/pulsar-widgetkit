// Stand-in for gi://St (the shell's toolkit), only for the example tests. Actors are plain objects that remember
// their properties and children, so the tests can read back what a widget "drew". It cannot say how it LOOKS.
class Actor {
    constructor(props = {}) {
        this.children = [];
        this.visible = true;
        this.style = '';
        this.text = '';
        this.destroyed = false;
        Object.assign(this, props);
    }

    add_child(child) {
        this.children.push(child);
    }

    destroy() {
        this.destroyed = true;
    }

    // All the text in this actor and below, in order (what a person would read).
    allText() {
        return [this.text, ...this.children.filter(c => c.visible).map(c => c.allText())].filter(Boolean).join(' | ');
    }
}

export default {
    Label: class Label extends Actor {},
    BoxLayout: class BoxLayout extends Actor {},
    Widget: class Widget extends Actor {},
    Bin: class Bin extends Actor {},
};
