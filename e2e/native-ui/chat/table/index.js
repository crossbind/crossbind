export default function transcript() {
    return {
        name: 'transcript',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                ios: { sources: ['transcript.mm'], frameworks: ['QuartzCore'] },
                android: {
                    sources: ['transcript.cpp'], java: 'android', class: 'dev.crossbind.chat.Transcript',
                },
            },
        },
    };
}
