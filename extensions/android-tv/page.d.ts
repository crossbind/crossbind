/**
 * Has the arrows of a TV's remote walk the page, from the call on: each moves the focus to the nearest control that way, or
 * scrolls the text there is to read first. A field they reach takes no typing until OK, which opens the keyboard. An area of
 * text that scrolls is a stop of its own with `tabindex="-1"`. On any other device it does nothing.
 */
export declare function takeArrows(): void;
