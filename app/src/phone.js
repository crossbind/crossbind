import { device } from '@crossbind/extension-app/page';
import { controls, haptics } from '@crossbind/extension-native-ui/page';
import { t } from './i18n/index.js';

// What a phone's system does for the page: the areas' tabs under a narrow one and its haptics. A desktop has neither, and
// a wide page has a sidebar of its own (main.jsx).
export const IN_APP = Boolean(process.env.CROSSBIND_PLATFORM);
export const IS_PHONE = IN_APP && ['ios', 'android'].includes(device.platform);
export const IS_TV = IN_APP && device.formFactor === 'tv';

const SYMBOLS = Object.freeze({
    Learn: 'book', Playground: 'chevron.left.forwardslash.chevron.right', Projects: 'square.stack.3d.up', Settings: 'gearshape',
});
// The page's --accent in each theme (styles.css).
export const ACCENT = Object.freeze({ light: '#166534', dark: '#7afa96' });
let onPress = () => {};
let hasTabs = false;
// How many of the page's sheets are up, one of which takes the screen to its foot, with the tabs' room and presses.
let sheets = 0;
const fitTabs = () => { if (hasTabs) controls.update({ hidden: sheets > 0 }).catch(globalThis.reportError); };

// What the system tells the page as its user presses a tab, which the app's own run presses here too once they are up.
export const pressTab = (name) => onPress(name);
export const areTabsUp = () => hasTabs;

export async function mountTabs(areas, selected, onChoose) {
    onPress = onChoose;
    const tabs = areas.map((name) => ({ id: name, title: t(name), symbol: SYMBOLS[name] }));
    // Run and the output stay above the keyboard while their user types.
    const unmount = await controls.mount({ tabs, selected, accentColor: ACCENT, keyboardResize: true }, ({ id }) => pressTab(id));
    hasTabs = true;
    if (sheets > 0) fitTabs();
    return () => {
        hasTabs = false;
        unmount();
    };
}
export const selectTab = (name) => controls.update({ selected: name });

export function coverTabs(isUp) {
    sheets += isUp ? 1 : -1;
    fitTabs();
}

// Nothing on a tablet, which taps nobody.
export const impact = IS_PHONE && device.formFactor === 'phone' ? haptics.impact : null;

// How a run ended (useRunner.js), felt: done or gone wrong, and nothing where its user stopped it.
const FELT = Object.freeze({ done: 'success', error: 'error', timeout: 'error', failed: 'error' });
export function feelEnd(ended) {
    if (impact && Object.hasOwn(FELT, ended)) haptics.notification(FELT[ended]).catch(globalThis.reportError);
}
