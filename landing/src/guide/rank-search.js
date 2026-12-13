// Shared by the browser and Pages. Keep the site pages and translations out of the function bundle.
const MAX_RESULTS = 8;

// Lower case goes by the language, so Turkish İ and I fold as Turkish does, and ’ reads as ': a page writes one (French
// ’, English ') and a reader types either, as their keyboard gives it.
export const fold = (text, lang) => text.toLocaleLowerCase(lang).replaceAll('’', "'");

// Capped, because past a handful the count says "this page is about it" and nothing more.
const MAX_FREQUENCY_BONUS = 5;

function countOccurrences(haystack, term) {
    let count = 0;
    let at = haystack.indexOf(term);
    while (at !== -1 && count < MAX_FREQUENCY_BONUS) {
        count += 1;
        at = haystack.indexOf(term, at + term.length);
    }
    return count;
}

function scoreEntry(entry, terms) {
    let score = 0;
    for (const term of terms) {
        if (!entry.haystack.includes(term)) return 0;
        if (entry.lowerTitle.startsWith(term)) score += 100;
        else if (entry.lowerTitle.includes(term)) score += 60;
        else if (entry.lowerSub.includes(term)) score += 25;
        // Frequency separates the page that is about a term from one that mentions it in passing.
        score += countOccurrences(entry.haystack, term);
    }
    return score;
}

export function rankSearch(index, query, lang) {
    const terms = fold(query, lang).trim().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];

    return index
        .map((entry) => ({ entry, score: scoreEntry(entry, terms) }))
        .filter((hit) => hit.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_RESULTS)
        .map((hit) => hit.entry);
}
