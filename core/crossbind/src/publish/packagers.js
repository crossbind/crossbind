// Which packagers run on an output's files, and in which order.
import { crossbindExtensions } from '../utils/crossbindExtensions.js';
import { stop } from './terminal.js';

export const inWords = (names, word = 'or') => (names.length > 1 ? `${names.slice(0, -1).join(', ')} ${word} ${names.at(-1)}` : names[0]);
export const byPlatform = (all, platform) => [].concat(all?.[platform] ?? all?.any ?? []);
export const takenBy = ({ packager }, platform) => byPlatform(packager.from, platform);
const OUT = 'in without, in crossbind.config.js';

// The packagers to run on an output's files, each once and after the one whose file it takes: those on the way to the form a store
// asks for, else all that a file of the output reaches. One whose file cannot be made of these has nothing to do here, however many
// make one form. Where no way leads to the form, `why` says which link of it is missing. A packager whose file nothing in the project
// makes, two that make one form and a circle stop, with names, unless it is asked alone whether there is a way.
export function packagersFor(extensions, gives, platform, { form = null, of = null, on = platform, isFor = () => true, without = [], isAsking = false } = {}) {
    // No packager takes the files of an output that names no form.
    if (!gives.length) return form ? { why: `${form.by} takes ${form.form}, and nothing is packed of ${of} on ${on}` } : { packagers: [] };
    const listed = extensions.filter((one) => one.packager && !without.includes(one) && takenBy(one, platform).length && isFor(one.packager));
    const taking = (forms, passed = []) => listed.filter((one) => !passed.includes(one) && takenBy(one, platform).some((taken) => forms.includes(taken)));
    const reached = (forms, passed = []) => {
        const all = [...new Set([...forms, ...taking(forms, passed).map(({ packager }) => packager.makes)])];
        return all.length === forms.length ? all : reached(all, passed);
    };
    const wayTo = (wanted, after = []) => {
        if (gives.includes(wanted)) return [];
        const makers = listed.filter((one) => one.packager.makes === wanted && taking(reached(gives, [...after, one])).includes(one) && !after.includes(one));
        if (makers.length > 1 && !isAsking) stop(`${inWords(makers.map(({ name }) => name), 'and')} each make ${wanted} on ${platform}: name one of them ${OUT}.`);
        const [one] = makers;
        const forms = takenBy(one, platform);
        const there = reached(gives, [...after, one]);
        return [...wayTo(forms.find((from) => gives.includes(from)) ?? forms.find((from) => there.includes(from)), [...after, one]), one];
    };
    // From a form back to the link that is missing, or to the one where a form is made of itself.
    const lackOf = (wanted, by, has, where, after = [], links = []) => {
        const one = listed.find(({ packager }) => packager.makes === wanted);
        const all = [...links, `${by} takes ${wanted}`];
        if (!one) return `${all.join(', for which ')}, which nothing in this project makes ${where.of ? `of ${where.of} ` : ''}on ${where.on}: it has ${has.length ? inWords(has, 'and') : 'nothing to pack'} there, and needs an extension that makes ${wanted}`;
        const at = after.indexOf(one);
        if (at >= 0) return `${all.slice(0, at + 1).join(', for which ')}, which is made of itself on ${where.on}, through ${inWords(after.slice(at).map(({ name }) => name), 'and')}: name one of them ${OUT}`;
        return lackOf(takenBy(one, platform)[0], one.name, has, where, [...after, one], all);
    };
    const possible = reached(gives);
    if (form && !possible.includes(form.form)) return { why: lackOf(form.form, form.by, possible, { of, on }) };
    const ways = form ? [wayTo(form.form)] : taking(possible).map(({ packager }) => wayTo(packager.makes));
    // One whose file comes of another output, or of one made for other platforms, has nothing to do here. Where a packager is missing on the
    // way from an output to it, the list is wrong, if it is the whole list.
    const formsIn = (ofPlatform) => [...crossbindExtensions(), ...extensions].flatMap(({ outputs = {} }) => Object.values(outputs).flat().flatMap(({ forms = {} }) => ofPlatform(forms)));
    const startable = taking(reached(formsIn((forms) => Object.values(forms).flat())));
    const stray = !form && !without.length && !isAsking && listed.find((one) => !startable.includes(one));
    if (stray) stop(`${lackOf(takenBy(stray, platform)[0], stray.name, reached(formsIn((forms) => byPlatform(forms, platform))), { on: platform })}.`);
    return { packagers: [...new Set(ways.flat())] };
}
