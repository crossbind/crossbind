import { CREATE_COMMAND } from '../../../data.js';

export default {
    slug: 'cli/create-crossbind',
    title: 'npm create crossbind',
    label: 'create-crossbind',
    description: 'Scaffolds a project from a template.',
    lede: '`npm create crossbind` scaffolds a project from a template.',
    blocks: [
        {
            type: 'code',
            file: 'shell',
            code: `${CREATE_COMMAND}
${CREATE_COMMAND} -- my-app Web React Vite`,
        },
        {
            type: 'p',
            text: 'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.',
        },
    ],
};
