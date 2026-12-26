// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Lebensdauer von Objekten',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'Wann ein aus JavaScript erzeugtes C++-Objekt freigegeben wird und wie du es sofort freigibst.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'Ein mit `new` erzeugtes Objekt lebt in C++. Der Garbage Collector gibt es frei, sobald sein Handle weg ist, und `delete()` gibt es sofort frei.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` zählt sich selbst: Der Konstruktor zählt eins hinzu, und der Destruktor zieht eins ab. Nach `await first.delete()` sinkt die Anzahl sofort, und `first` kann nicht mehr verwendet werden. `second` verschwindet, wann immer der Collector es einsammelt.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'Der Collector berücksichtigt nur das kleine JavaScript-Handle, nicht den Speicher dahinter. Rufe `delete()` bei einem Objekt auf, das viel Speicher oder eine Ressource wie eine Datei hält, und bei Objekten, die in einer Schleife erzeugt werden.',
    'Try it': 'Ausprobieren',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Erzeuge zehn Blöcke in einer Schleife und gib die Anzahl aus, lösche dann jeden Block innerhalb der Schleife und gib sie erneut aus.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
