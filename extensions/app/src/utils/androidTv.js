export const TV_OUTPUT = 'android-tv';
// Android 12, the oldest a TV's package takes: Google Play takes no TV app that asks for more.
export const TV_MIN_SDK = 31;

export const isTv = ({ output }) => output === TV_OUTPUT;

// Whether the app has a package for TVs, by the extensions its config lists.
export const hasTvPackage = ({ extensions = [] }) => extensions.some(({ gives }) => gives?.['app:part']?.android?.tv);

export const hasTvPart = ({ value }) => Boolean(value?.android?.tv);
