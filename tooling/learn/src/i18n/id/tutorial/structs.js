// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': 'Struct dan enum',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'Struct dengan bidang public dan enum berlingkup, dipakai dari JavaScript.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'Bidang (field) public pada struct menjadi properti, dan setiap anggota enum tersedia dengan namanya.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` membuat `Point` dengan kedua bidang bernilai nol. Bidang adalah properti: `await at.x` membacanya dan `at.x = 1` menulisnya. `step` menerima titik itu berdasarkan nilai, sehingga C++ bekerja pada salinannya dan mengembalikan titik baru.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'Anggota `enum class Direction` adalah `Direction.North`, `Direction.East`, dan seterusnya, yang dapat langsung diberikan ke C++. Bidang bertipe angka, `bool`, atau `std::string` adalah properti; bidang bertipe vector atau kelas memerlukan metode pengakses.',
    'Try it': 'Coba',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Kelilingi persegi itu ke arah sebaliknya. Tidak ada `turnLeft`: panggil `turnRight` tiga kali.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
