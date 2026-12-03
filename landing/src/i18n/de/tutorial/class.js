// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Start: 'Einstieg',
    'A class': 'Eine Klasse',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Deklariere eine Klasse in einer C++-Header-Datei und nutze sie als JavaScript-Klasse.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'Eine C++-Klasse kommt als JavaScript-Klasse an: `new` führt ihren Konstruktor aus, und ihre öffentlichen Methoden sind Methoden.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` deklariert `Counter` unter einer Funktion wie der aus der letzten Lektion. `await new Counter(41)` führt den C++-Konstruktor aus; `increment` und `value` sind seine öffentlichen Methoden, und `current` ist privat und bleibt in C++.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'Das Objekt lebt in C++, und JavaScript hält ein Handle darauf. Der Garbage Collector gibt es frei, sobald das Handle weg ist; [Lebensdauer von Objekten](/tutorial/lifetime/) zeigt, wie du es früher freigibst.',
    'Try it': 'Ausprobieren',
    'Start a second counter at 100, increment it twice and print both values.':
        'Starte einen zweiten Zähler bei 100, erhöhe ihn zweimal und gib beide Werte aus.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
