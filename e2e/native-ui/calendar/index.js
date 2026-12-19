// A screen supplied by the app. It depends only on the public extension contract.
export default function calendar() {
    return {
        name: 'calendar',
        root: import.meta.dirname,
        contract: 13,
        gives: {
            'app:part': {
                ios: { sources: ['calendar.mm'] },
                android: {
                    sources: ['calendar.cpp'], java: 'android', class: 'dev.crossbind.calendar.CalendarExtension',
                },
            },
        },
    };
}
