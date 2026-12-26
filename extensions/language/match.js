function fullLocale(tag) {
    try {
        return new Intl.Locale(tag).maximize();
    } catch {
        return null;
    }
}

// The first of these tags an app of these languages has: one of its language and script, its region's own first.
export function matchedLanguage(languages, tags) {
    const known = languages.map((code) => ({ code, locale: fullLocale(code) }));
    for (const asked of tags.map(fullLocale).filter(Boolean)) {
        const near = known.filter(({ locale }) => locale.language === asked.language && locale.script === asked.script);
        const found = near.find(({ locale }) => locale.region === asked.region) ?? near[0];
        if (found) return found.code;
    }
    return null;
}
