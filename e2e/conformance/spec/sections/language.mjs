import { rejecting } from './expect.mjs';

// A language that speaks crossbind's flat binding ABI (crossbind_embind.h) binds these functions of ints in its own
// syntax, and its leg hands them over as `language`: add(a, b) = a + b, mul(a, b) = a * b, square(x) = x * x and
// answer() = 42. Every adapter carries them alike, and refuses a call short of an argument rather than reading what
// is not there: embind-jsi names the count, the web adapter the argument's type.
export function languageChecks({ add }, s) {
    const rejects = rejecting(add);
    add('language:function', () => s.add(2, 3), 5);
    add('language:negative', () => s.add(-7, 3), -4);
    add('language:anotherFunction', () => s.mul(4, 5), 20);
    add('language:oneArgument', () => s.square(9), 81);
    add('language:noArgument', () => s.answer(), 42);
    rejects('language:missingArgument', () => s.add(1), /argument|takes a number/);
}
