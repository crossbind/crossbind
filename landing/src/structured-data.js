import { BRAND, HERO_HEADLINE, REPO_URL, SITE, SITE_DESCRIPTION } from './data.js';
import LAB_PAGE, { APP_DOWNLOADS } from './pages/lab.js';

const HOME = `${SITE}/`;
const SOFTWARE_ID = `${HOME}#software`;

// What the home page says of crossbind in schema.org's terms, for search engines and models: other things have the name,
// a protein model among them, so it says this one is software, and where its repository and package are.
export const HOME_STRUCTURED_DATA = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': `${HOME}#website`,
            name: BRAND,
            url: HOME,
            about: { '@id': SOFTWARE_ID },
        },
        {
            '@type': 'SoftwareApplication',
            '@id': SOFTWARE_ID,
            name: BRAND,
            alternateName: 'cpp.js',
            disambiguatingDescription: 'A command-line toolchain for building JavaScript projects with C++ and Rust.',
            url: HOME,
            description: `${HERO_HEADLINE.replaceAll('\n', ' ')}. ${SITE_DESCRIPTION}`,
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'macOS, Linux, Windows',
            offers: { '@type': 'Offer', price: 0 },
            license: `${REPO_URL}/blob/main/LICENSE`,
            sameAs: [REPO_URL, 'https://www.npmjs.com/package/crossbind'],
        },
    ],
};

const script = (json) => ({ type: 'script', props: { type: 'application/ld+json' }, json });

// Every translation describes the same app. The WebSite and the CLI stay at the domain root.
export function structuredDataOf(address, page) {
    if (address === HOME) return [script(HOME_STRUCTURED_DATA)];
    if (page?.compare) {
        return [script({
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: page.title,
            description: page.description,
            url: address,
            dateModified: page.compare.updatedAt.slice(0, 10),
            about: { '@id': SOFTWARE_ID },
            publisher: { '@type': 'Organization', name: BRAND, url: HOME },
        })];
    }
    if (page?.kind !== 'lab') return [];
    return [script({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        '@id': `${SITE}${LAB_PAGE.href}#app`,
        name: page.title,
        disambiguatingDescription: page.summary,
        url: address,
        description: page.description,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: Object.keys(APP_DOWNLOADS),
    })];
}
