export default {
    slug: 'extension-api/api',
    title: 'Outputs and build services',
    description: 'An output declares how to make its files and what kind of file each one is.',
    lede: 'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.',
    blocks: [
        { type: 'h2', id: 'the-api', text: 'Output callbacks' },
        { type: 'p', text: 'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.' },
        { type: 'p', text: '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.' },
        { type: 'p', text: 'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.' },
        { type: 'p', text: 'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.' },
        { type: 'h2', id: 'doctor', text: 'Diagnostics' },
        { type: 'p', text: 'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).' },
    ],
};
