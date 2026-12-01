import { ENGLISH } from './text.js';

// Why Run is off, for its tooltip: a project the sample's prebuilt module serves runs without a compile, so an off Run
// is a project that needs one while the playground service cannot compile it.

export const paused = ({ t } = ENGLISH) => t('The playground is paused for now.');

export function runOffReason({
    prebuilt, session, canReset = false, i18n = ENGLISH,
}) {
    if (prebuilt) return null;
    const { t } = i18n;
    const service = session ? session.error ?? (session.enabled ? null : paused(i18n)) : t('The playground service has not answered yet.');
    if (!service) return null;
    return [t('This project needs a compile.'), service, canReset && t('Reset your changes to run it without one.')].filter(Boolean).join(' ');
}
