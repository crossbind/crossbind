import { BRAND, HERO_HEADLINE, REPO_URL, SITE, SITE_DESCRIPTION } from './data.js';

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

// Google reads a site's name at its domain's root alone, so no other page, a translated home page included, has it.
export const structuredDataOf = (address) => (address === HOME
    ? [{ type: 'script', props: { type: 'application/ld+json' }, json: HOME_STRUCTURED_DATA }]
    : []);
