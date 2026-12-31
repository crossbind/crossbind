export const TV_OUTPUT = 'android-tv';

export const isTv = ({ output }) => output === TV_OUTPUT;

// Whether the app has a package for TVs, by the extensions its config lists.
export const hasTvPackage = ({ extensions = [] }) => extensions.some(({ gives }) => gives?.['app:part']?.android?.tv);

export const hasTvPart = ({ value }) => Boolean(value?.android?.tv);
