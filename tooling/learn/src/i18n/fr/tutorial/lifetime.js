// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Durée de vie des objets',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'Quand un objet C++ créé depuis JavaScript est libéré, et comment le libérer immédiatement.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'Un objet créé avec `new` vit dans le C++. Le ramasse-miettes le libère une fois son handle disparu, et `delete()` le libère immédiatement.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` compte ses instances\u00a0: le constructeur en ajoute une et le destructeur en retire une. Après `await first.delete()`, le compte diminue aussitôt, et `first` n’est plus utilisable. `second` disparaît au moment où le ramasse-miettes le récupère.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'Le ramasse-miettes ne tient compte que du petit handle JavaScript, pas de la mémoire qui se trouve derrière. Appelez `delete()` sur un objet qui occupe beaucoup de mémoire ou détient une ressource comme un fichier, ainsi que sur les objets créés dans une boucle.',
    'Try it': 'Essayer',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Créez dix blocs dans une boucle et affichez le compte, puis supprimez chaque bloc à l’intérieur de la boucle et affichez de nouveau le compte.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
