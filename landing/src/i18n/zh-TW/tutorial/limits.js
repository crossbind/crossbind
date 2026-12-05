// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': '無法綁定的內容',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'crossbind 會略過的 C++（例如樣板和依型別區分的多載），以及如何包裝它們。',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind 綁定的是 C++ 的一個子集。超出範圍的部分會直接被略過，不會產生錯誤，而一個小小的包裝函式就能把它找回來。',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "樣板沒有單一的型別，所以 `larger` 不會被綁定；包裝它的一般函式 `largerInt` 則會被綁定。多載是依引數個數區分的：`describe(7, 'km')` 可以使用，但接受 `std::string` 的那個多載和接受 `int` 的引數個數相同，所以無法呼叫到。",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        '同樣會被略過的還有：private 成員、運算子、第二個基底類別，以及陣列或結構型別的欄位。涉及它不認得之型別（例如 `std::pair`）的函式，會在呼叫時失敗。規則請參閱 [C++](/guide/bindings/#rules)。',
    'Try it': '試試看',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "呼叫 `describe('seven', 'km')` 並閱讀錯誤訊息：是哪一個多載回應了？",
    'Tutorial: {title}': '教學：{title}',
};
