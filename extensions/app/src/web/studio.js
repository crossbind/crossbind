const $ = selector => document.querySelector(selector);
const platforms = { ios: 'iOS', android: 'Android', macos: 'macOS', windows: 'Windows', linux: 'Linux', web: 'Web' };
const sizes = {
    Phone: [412, 915], Tablet: [820, 1180], Laptop: [1280, 800], Desktop: [1600, 1000],
};
const touch = globalThis.matchMedia?.('(pointer: coarse)').matches;
const initialWebSize = touch && innerWidth <= 600 ? 'Phone' : touch && innerWidth <= 900 ? 'Tablet' : 'Laptop';
const appleTouch = touch && /iPhone|iPad|iPod|Macintosh/.test(globalThis.navigator?.userAgent);
const defaultBrowser = appleTouch ? 'ios' : 'android';
const state = { mobile: 'Phone', desktop: 'Laptop', web: initialWebSize, browser: defaultBrowser, rotated: false, dark: null };
const iphone = [393, 852];
const browserSize = 'This browser';
const darkPreference = globalThis.matchMedia?.('(prefers-color-scheme: dark)');
const darkTheme = () => state.dark ?? (siteTheme ? siteTheme === 'dark' : !!darkPreference?.matches);
function webSize(preset) {
    if (preset === browserSize) return [innerWidth, innerHeight];
    return state.browser === 'ios' && preset === 'Phone' ? iphone : sizes[preset];
}
let viewport = webSize(initialWebSize);
let previousViewport = viewport;
let autoFullscreen = false;
const devices = new Map();
const [{ name, entry: path, icon, base, playground, shared, demo }, languages] = await Promise.all(['config.json', 'languages.json'].map(async path =>
    (await fetch(path)).json()));
const address = new URL(location.href || location.origin);
const query = address.searchParams;
const container = base && window.frameElement?.ownerDocument.documentElement;
const embedded = base && query.get('embed') === '1' && parent !== window;
const example = playground && query.get('example');
const editor = playground && !example;
const entry = path + (demo === 'catalog' && query.get('menu') === '1' ? '?menu=1'
    : example ? '?example=' + encodeURIComponent(example) : '');
const siteLanguage = base && (query.get('lang') || container?.lang);
let siteTheme = container?.dataset.theme;
if (base && !siteTheme) {
    try { siteTheme = localStorage.getItem('crossbind.landing.theme'); } catch { /* private storage */ }
}
function appearance() {
    document.documentElement.dataset.theme = darkTheme() ? 'dark' : 'light';
    $('#theme').setAttribute('aria-pressed', darkTheme());
}
appearance();
if (embedded) {
    $('.window-actions').hidden = false;
    $('#close').onclick = () => parent.postMessage({ type: 'crossbind:preview-close' }, location.origin);
    address.searchParams.delete('embed');
    document.body.classList.add('embedded');
}
if (demo === 'catalog' || (demo === 'lab' && embedded)) document.body.classList.add('showcase');
if (editor || shared) document.body.classList.add('workspace');
if (example) document.body.classList.add('guide');
$('#project').textContent = name;
document.title = name + ' · crossbind';
const stage = $('main');
const size = $('#size');
const toolbar = $('#toolbar');
const panel = $('#panel');
const dismiss = $('#dismiss');
const fullscreen = $('#fullscreen');
const previewBar = $('#preview-bar');
const deviceMenu = $('#device-menu');
const mobile = platform => ['ios', 'android'].includes(platform);
const category = platform => platform === 'web' ? 'web' : mobile(platform) ? 'mobile' : 'desktop';

// The comparison changes every device together, including a page currently
// hidden behind another tab. New frames get the same settings before loading.
const language = $('#language');
const direction = $('#direction');
const textSize = $('#text-size');
const contrast = $('#contrast');
const motion = $('#motion');
const storageKey = 'crossbind.web.system';
const defaults = { language: '', direction: '', scale: 100, contrast: false, motion: false };
function addLanguages(label, codes) {
    if (!codes.length) return;
    const group = document.createElement('optgroup');
    group.label = label;
    for (const code of codes) {
        const option = document.createElement('option');
        option.value = code;
        option.lang = code;
        option.dir = 'auto';
        try {
            option.textContent = new Intl.DisplayNames([code], { type: 'language' }).of(code);
        } catch {
            option.textContent = code;
        }
        group.append(option);
    }
    language.append(group);
}
// Other languages let a developer check the app's fallback, even if it only
// ships one translation. Never imply the simulator translates page content.
const common = ['en', 'ar', 'de', 'es', 'fr', 'he', 'hi', 'id', 'it', 'ja', 'ko', 'pl', 'pt-BR', 'ru', 'tr', 'vi', 'zh-CN', 'zh-TW'];
addLanguages('App languages', languages);
addLanguages(languages.length ? 'Other system languages' : 'System languages', common.filter(code => !languages.includes(code)));
if (!languages.length) $('#language-note').textContent = 'This app lists no translations. The page can still read the system language.';

let system = defaults;
function configure(frame) {
    frame.dataset.language = system.language || (siteLanguage && /^[a-z]{2,3}(-[a-zA-Z]{2,4})?$/.test(siteLanguage) ? siteLanguage : '');
    frame.dataset.direction = system.direction;
    frame.dataset.scale = String(system.scale);
    frame.dataset.motion = String(system.motion);
    frame.dataset.contrast = String(system.contrast);
    frame.parentElement.toggleAttribute('data-contrast', system.contrast);
}
function applySystem() {
    system = {
        language: language.value, direction: direction.value, scale: Number(textSize.value),
        contrast: contrast.checked, motion: motion.checked,
    };
    const changed = Object.keys(defaults).some(key => system[key] !== defaults[key]);
    $('#system').classList.toggle('changed', changed);
    $('#defaults').disabled = !changed;
    $('#scale').textContent = system.scale + '%';
    textSize.setAttribute('aria-valuetext', system.scale + '%');
    try {
        if (changed) sessionStorage.setItem(storageKey, JSON.stringify(system));
        else sessionStorage.removeItem(storageKey);
    } catch { /* Settings still work when storage is disabled. */ }
    for (const device of devices.values()) {
        configure(device.frame);
        device.send('system');
    }
}
function restoreSystem(saved) {
    for (const field of [language, direction]) {
        const options = Array.from(field.querySelectorAll('option'));
        (options.find(option => option.value === saved[field.id]) ?? options[0]).selected = true;
    }
    textSize.value = String(Number.isFinite(saved.scale) ? saved.scale : defaults.scale);
    contrast.checked = saved.contrast === true;
    motion.checked = saved.motion === true;
    applySystem();
}
let saved;
try { saved = JSON.parse(sessionStorage.getItem(storageKey)); } catch { /* Use the defaults. */ }
restoreSystem(saved ?? defaults);
language.onchange = direction.onchange = contrast.onchange = motion.onchange = textSize.oninput = applySystem;
$('#defaults').onclick = () => restoreSystem(defaults);

function reload(frame) {
    try {
        frame.contentWindow.location.reload();
    } catch {
        frame.src = entry;
    }
}

function projectPage(value, current) {
    let url;
    try { url = new URL(value, current); } catch { return; }
    if (url.origin === location.origin && /^https?:$/.test(url.protocol) && !url.username && !url.password
        && !url.pathname.startsWith('/__crossbind/') && (!base || url.pathname === path)) return url.href;
}

// Keep navigation local to this frame. The outer window's history also
// includes the studio and any other projects open in the comparison.
function browserBar(frame, find, send) {
    const address = find('.address');
    const open = find('.open-web');
    const previous = find('.previous');
    const next = find('.next');
    const trail = [new URL(entry, location.origin).href];
    let index = 0, canGoBack = false;
    const typing = () => frame.parentElement.hasAttribute('data-typing');
    function updateBack() {
        previous.disabled = !canGoBack && !typing();
        const label = typing() ? 'Dismiss keyboard' : 'Go back';
        previous.title = label;
        previous.setAttribute('aria-label', label);
    }
    address.value = open.href = trail[0];
    // Use the loaded page, never an unsubmitted address. Check again on
    // activation for routers using pushState without the Navigation API.
    const current = () => frame.contentDocument ? frame.contentWindow.location.href : trail[0];
    const updateLink = () => { open.href = projectPage(current()) ?? trail[0]; };
    open.onpointerdown = open.onclick = updateLink;
    function sync() {
        const page = frame.contentWindow;
        const href = page.location.href;
        updateLink();
        if (href === 'about:blank') return;
        address.value = href;
        address.setCustomValidity('');
        if (page.navigation?.currentEntry) {
            canGoBack = page.navigation.canGoBack;
            next.disabled = !page.navigation.canGoForward;
        } else {
            if (trail[index] !== href) trail.splice(++index, Infinity, href);
            canGoBack = index > 0;
            next.disabled = index === trail.length - 1;
        }
        updateBack();
    }
    frame.onload = () => {
        const page = frame.contentWindow;
        if (!frame.contentDocument) {
            address.value = '';
            open.href = trail[0];
            canGoBack = true;
            updateBack();
            next.disabled = true;
            return;
        }
        sync();
        if (page.navigation?.currentEntry) page.navigation.addEventListener('currententrychange', sync);
        else {
            page.addEventListener('hashchange', sync);
            page.addEventListener('popstate', sync);
        }
    };
    function move(delta) {
        if (!frame.contentDocument) {
            frame.src = entry;
            return;
        }
        const page = frame.contentWindow;
        if (page.navigation?.currentEntry) {
            const result = delta < 0 ? page.navigation.back() : page.navigation.forward();
            result.finished.catch(sync);
        } else if (trail[index + delta]) {
            index += delta;
            page.location.replace(trail[index]);
        }
    }
    previous.onpointerdown = event => { if (typing()) event.preventDefault(); };
    previous.onclick = () => typing() ? send('back') : move(-1);
    next.onclick = () => move(1);
    find('.refresh').onclick = () => reload(frame);
    address.onfocus = () => address.select();
    address.oninput = () => address.setCustomValidity('');
    find('.browser').onsubmit = event => {
        event.preventDefault();
        const href = projectPage(address.value.trim(), current());
        if (!href) {
            address.setCustomValidity('Enter a page address in this project.');
            address.reportValidity();
            return;
        }
        frame.contentWindow.location.href = href;
    };
    return updateBack;
}

// Use both dimensions so rotating a phone, or a narrow desktop window,
// does not switch input methods. Custom sizes follow the same breakpoints.
function webForm(width, height) {
    // A narrow browser window still uses its own keyboard and browser chrome.
    if (state.web === browserSize) return 'web';
    const short = Math.min(width, height);
    if (short < 280 || Math.max(width, height) > 1200 || short > 900) return 'web';
    return short <= 600 ? 'phone' : 'tablet';
}

function updateAddress(platform) {
    let hash = '#' + platform;
    if (platform === 'web' && state.web === browserSize) hash += '/browser';
    else if (platform === 'web') {
        const regular = webSize(state.web);
        const size = regular && regular[0] === viewport[0] ? state.web.toLowerCase() : viewport.join('x');
        if (webForm(...viewport) !== 'web') hash += '/' + size + '/' + state.browser;
        else if (size !== initialWebSize.toLowerCase()) hash += '/' + size;
    }
    history.replaceState(null, '', hash);
    if (embedded) {
        address.hash = hash;
        $('#detach').href = address.href;
    }
}

function customSize(values) {
    if (!values.every(value => Number.isInteger(value) && value >= 1 && value <= 16384)) return false;
    viewport = values;
    state.web = Object.keys(sizes).find(key => {
        const [w, h] = webSize(key);
        return (w === values[0] && h === values[1]) || (h === values[0] && w === values[1]);
    }) ?? 'Custom';
    return true;
}

function selectWebSize(preset) {
    if (preset === browserSize && state.web !== browserSize) previousViewport = viewport;
    state.web = preset;
    viewport = webSize(preset);
}

// Scale the case, keeping the app's logical viewport and input profile intact.
function fitDevice(area, chassis, width, height, margin) {
    // This browser already has the tab's exact dimensions. Float the handle
    // above the page without reserving any space for it.
    if (chassis.closest('.this-browser') && !stage.classList.contains('compare')) {
        chassis.style.top = '';
        chassis.style.transform = '';
        return 1;
    }
    const w = area.clientWidth, h = area.clientHeight;
    let scale, offset = 0;
    if (panel.hidden) {
        scale = Math.min(1, (w - margin) / width, (h - margin) / height);
    } else {
        width += margin;
        height += margin;
        // The handle usually fits beside the device. Otherwise leave just
        // enough space above it to keep the whole app reachable.
        const overlaps = (w + h * width / height) / 2 > panel.offsetLeft;
        const inset = !stage.classList.contains('compare') && overlaps ? panel.offsetHeight + 2 : 0;
        scale = Math.min(w / width, (h - inset) / height);
        offset = Math.max(0, inset - (h - height * scale) / 2);
    }
    chassis.style.top = offset ? 'calc(50% + ' + offset + 'px)' : '';
    chassis.style.transform = `translate(-50%, -50%) scale(${Math.max(0, scale)})`;
    return scale;
}

function draw(platform) {
    const card = $('template').content.firstElementChild.cloneNode(true);
    const label = platforms[platform];
    const phone = mobile(platform);
    const web = platform === 'web';
    card.dataset.os = platform;
    const find = selector => card.querySelector(selector);
    const frame = find('iframe');
    const chassis = find('.chassis');
    const device = find('.device');
    const area = find('.stage');
    const select = find('.name');
    select.textContent = label;
    select.onclick = () => choose(platform);
    const back = find('.back');
    const keyboard = find('.keyboard');
    const profiles = find('.profiles');
    const browser = find('.browser');
    const send = action => frame.contentWindow?.postMessage({ action }, location.origin);
    const updateBack = web && browserBar(frame, find, send);
    if (base) frame.dataset.previewBase = base;
    if (web && (editor || shared)) {
        find('.open-web').hidden = true;
        find('.browser').hidden = true;
    }
    if (!web) {
        find('.dimensions').remove();
        find('.open-web').remove();
        profiles.remove();
        browser.remove();
    }
    const choices = web ? Array.from(profiles.children) : [];
    for (const choice of choices) {
        choice.onpointerdown = event => event.preventDefault();
        choice.onclick = () => {
            if (state.browser === choice.dataset.browser) return;
            state.browser = choice.dataset.browser;
            // Switch stock phone dimensions, retaining rotation. A manually
            // entered viewport is the developer's and stays the same size.
            if (state.web === 'Phone') {
                const [w, h] = webSize('Phone');
                viewport = viewport[0] > viewport[1] ? [h, w] : [w, h];
            }
            resize();
            if (!stage.classList.contains('compare')) updateAddress('web');
        };
    }
    const output = find('output');
    let scaleLabel;
    const pageSize = () => {
        const height = parseFloat(frame.style.getPropertyValue('--viewport'));
        const covered = parseFloat(frame.style.getPropertyValue('--keyboard-height')) || 0;
        const page = Math.max(0, height - covered);
        output.textContent = card.classList.contains('mobile') ? `Page ${frame.width} × ${page} · ${scaleLabel}` : scaleLabel;
    };
    const keyboardState = visible => {
        keyboard.setAttribute('aria-pressed', visible);
        if (web) {
            updateBack();
            pageSize();
        }
    };
    frame.addEventListener('load', () => keyboardState(device.hasAttribute('data-typing')));
    const fields = Array.from(card.querySelectorAll('.dimensions input'));
    for (const field of fields) {
        field.oninput = () => {
            const values = fields.map(input => Number(input.value));
            if (!customSize(values)) return;
            if (!stage.classList.contains('compare')) {
                markSize('web');
                updateAddress('web');
            }
            resize();
        };
        field.onblur = () => { field.value = String(viewport[fields.indexOf(field)]); };
        field.onkeydown = event => { if (event.key === 'Enter') field.blur(); };
    }
    back.hidden = keyboard.hidden = !phone;
    // The simulator controls must not blur the field before the page gets Back.
    back.onpointerdown = keyboard.onpointerdown = event => event.preventDefault();
    back.onclick = () => send('back');
    keyboard.onclick = () => send('keyboard');
    frame.title = name + ' · ' + label;
    frame.dataset.platform = platform;
    configure(frame);
    const [left, right] = card.querySelectorAll('.chrome span');
    if (platform === 'linux') right.textContent = '−　□　×';
    if (platform === 'windows' && icon) {
        const image = document.createElement('img');
        image.alt = '';
        image.src = icon;
        find('.chrome i').append(image);
    }
    const resize = () => {
        const preset = state[category(platform)];
        const [w, h] = web ? viewport : platform === 'ios' && preset === 'Phone' ? iphone : sizes[preset];
        const [width, height] = phone && state.rotated ? [h, w] : [w, h];
        if (editor && !card.hidden && !stage.classList.contains('compare')) {
            deviceMenu.querySelector('span').textContent = `${width} × ${height}`;
        }
        const form = web ? webForm(width, height) : phone ? preset.toLowerCase() : 'desktop';
        const tablet = form === 'tablet';
        const handheld = form === 'phone' || tablet;
        const compact = form === 'phone' && width > height;
        const shell = web && handheld ? state.browser : platform;
        const ios = shell === 'ios';
        card.dataset.shell = shell;
        card.dataset.form = form;
        card.classList.toggle('mobile', handheld);
        card.classList.toggle('landscape', handheld && width > height);
        keyboard.hidden = !handheld;
        left.textContent = handheld ? (ios ? '9:41' : '10:00') : name;
        const browserHeight = web && handheld ? (compact ? 44 : tablet ? 52 : ios ? 62 : 56) : 0;
        if (web) {
            card.classList.toggle('this-browser', preset === browserSize);
            profiles.hidden = !handheld;
            for (const choice of choices) choice.setAttribute('aria-pressed', choice.dataset.browser === shell);
            const below = ios && form === 'phone' && !compact;
            card.classList.toggle('bottom-address', below);
            // Move the controls alone. Moving the iframe would reload the project.
            const anchor = !handheld ? area : below ? find('.home') : frame;
            if (browser.nextElementSibling !== anchor) anchor.before(browser);
            device.style.setProperty('--browser-height', browserHeight + 'px');
            frame.title = name + ' · Web' + (handheld ? (ios ? ' · iOS Safari' : ' · Android Chrome') : '');
        }
        // The web view occupies the usable rectangle. In landscape the island
        // moves to the left edge. An iPad has no cutout in either orientation.
        const desktopTop = web ? 0 : platform === 'windows' ? 30 : 34;
        const top = ios ? (tablet ? 32 : compact ? 0 : 59) : handheld ? (tablet ? 24 : 32) : desktopTop;
        const bottom = ios ? (tablet || compact ? 20 : 21) : handheld ? 24 : 0;
        const side = compact ? (ios ? 59 : 32) : 0;
        const pageHeight = height - top - bottom - browserHeight;
        const border = ios ? (tablet ? 18 : 10) : handheld ? 8 : 1;
        const margin = ios ? 16 : handheld || panel.hidden ? 4 : 0;
        const scale = fitDevice(area, chassis, width + 2 * border, height + 2 * border, margin);
        device.style.setProperty('--safe-top', top + 'px');
        device.style.setProperty('--safe-bottom', bottom + 'px');
        device.style.setProperty('--safe-side', side + 'px');
        device.style.setProperty('--bezel', border + 'px');
        // A compact landscape browser can have less room than the keyboard
        // alone. Fit its four rows first and leave room for the active field.
        const short = web && handheld && pageHeight < 254;
        const small = compact || (web && handheld && pageHeight < 330);
        device.style.setProperty('--key-height', short ? '26px' : small ? '32px' : '44px');
        device.style.setProperty('--key-gap', short ? '2px' : small ? '5px' : '10px');
        if (web) device.style.setProperty('--keyboard-limit', Math.max(0, pageHeight - 72) + 'px');
        device.style.width = width + 'px';
        device.style.colorScheme = darkTheme(web) ? 'dark' : 'light';
        frame.width = width - side * 2;
        frame.style.setProperty('--viewport', pageHeight + 'px');
        frame.style.colorScheme = device.style.colorScheme;
        scaleLabel = Math.max(0, Math.round(scale * 100)) + '%';
        if (web) {
            pageSize();
            const label = handheld ? 'Screen' : 'Viewport';
            find('.dimensions').setAttribute('aria-label', label + ' size');
            fields[0].setAttribute('aria-label', label + ' width');
            fields[1].setAttribute('aria-label', label + ' height');
        } else output.textContent = `${width} × ${height} · ${scaleLabel}`;
        fields.forEach((field, i) => {
            if (field !== document.activeElement) field.value = String(viewport[i]);
        });
        const profile = web && handheld ? shell : undefined;
        if (frame.dataset.form !== form || frame.dataset.browser !== profile) {
            const mounted = frame.dataset.form !== undefined;
            frame.dataset.form = form;
            if (profile) frame.dataset.browser = profile;
            else delete frame.dataset.browser;
            if (web && mounted) send('viewport');
            else frame.src = entry;
        }
    };
    // A device stays mounted when switching between it and the comparison.
    const observer = new ResizeObserver(resize);
    observer.observe(area);
    stage.append(card);
    resize();
    return { card, resize, frame, keyboardState, send };
}

function markSize(group) {
    for (const button of size.children) button.setAttribute('aria-pressed', button.dataset.size === state[group]);
    const live = group === 'web' && state.web === browserSize;
    $('#theme').setAttribute('aria-pressed', darkTheme(group === 'web'));
    $('#rotate').hidden = group === 'desktop' || group === 'all' || live;
    // Restore the studio when leaving this preset, unless the user had
    // already enabled fullscreen independently.
    if (live && panel.hidden) {
        setFullscreen(true);
        autoFullscreen = true;
    } else if (live) showToolbar(false);
    else if (autoFullscreen) setFullscreen(false);
}
function sizePicker(platform) {
    size.hidden = platform === 'all';
    if (size.hidden) return markSize('all');
    const group = category(platform);
    for (const button of size.children) {
        button.hidden = group !== 'web' && button.dataset.group !== group;
        button.onclick = () => {
            if (state[group] === button.dataset.size && group !== 'web') return;
            if (group === 'web') {
                selectWebSize(button.dataset.size);
                updateAddress('web');
            } else state[group] = button.dataset.size;
            markSize(group);
            devices.get(platform).resize();
        };
    }
    markSize(group);
}

function choose(platform) {
    const all = platform === 'all';
    if (editor) {
        deviceMenu.querySelector('strong').textContent = $('#' + platform).textContent;
        if (all) deviceMenu.querySelector('span').textContent = '';
    }
    stage.classList.toggle('compare', all);
    const nav = $('nav');
    for (const tab of nav.children) {
        tab.setAttribute('aria-pressed', tab.id === platform);
        if (tab.id === platform && nav.scrollWidth > nav.clientWidth) {
            nav.scrollLeft = tab.offsetLeft - nav.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2;
        }
    }
    sizePicker(platform);
    toolbar.classList.toggle('web', platform === 'web');
    for (const key of Object.keys(platforms)) {
        const visible = all || key === platform;
        if (visible && !devices.has(key)) devices.set(key, draw(key));
        const device = devices.get(key);
        if (!device) continue;
        if (!visible && key === 'web' && device.frame.parentElement.hasAttribute('data-typing')) device.send('back');
        device.card.hidden = !visible;
        if (visible) device.resize();
    }
    updateAddress(platform);
}

for (const button of $('nav').children) button.onclick = () => choose(button.id);
// The docked preview and the fullscreen handle open the same controls. Move
// only the button, keeping the device and its running application mounted.
function dockPreview(docked) {
    document.body.classList.toggle('docked', docked);
    previewBar.hidden = !docked;
    (docked ? previewBar : $('.tools')).append(fullscreen);
}
function showToolbar(visible) {
    toolbar.hidden = !visible;
    dismiss.hidden = (panel.hidden && previewBar.hidden) || !visible;
    const trigger = previewBar.hidden ? panel : deviceMenu;
    trigger.setAttribute('aria-expanded', visible);
    panel.title = visible ? 'Hide toolbar' : 'Show toolbar';
    panel.setAttribute('aria-label', panel.title);
}
function setFullscreen(enabled) {
    autoFullscreen = false;
    document.body.classList.toggle('fullscreen', enabled);
    fullscreen.setAttribute('aria-pressed', enabled);
    fullscreen.title = enabled ? 'Exit fullscreen preview' : 'Fullscreen preview';
    fullscreen.setAttribute('aria-label', fullscreen.title);
    fullscreen.querySelector('span').textContent = enabled ? 'Exit' : 'Fullscreen';
    panel.hidden = !enabled;
    if (editor) dockPreview(!enabled);
    showToolbar(!enabled && !editor);
    if ((editor || embedded) && parent !== window)
        parent.postMessage({ type: 'crossbind:preview-fullscreen', enabled }, location.origin);
    for (const { card, resize } of devices.values()) if (!card.hidden) resize();
}
function exitFullscreen() {
    const live = toolbar.classList.contains('web') && state.web === browserSize;
    if (live) customSize(previousViewport);
    setFullscreen(false);
    if (live) {
        updateAddress('web');
        markSize('web');
    }
}
// Keep the active field and its on-screen keyboard when using the preview controls.
fullscreen.onpointerdown = panel.onpointerdown = deviceMenu.onpointerdown = dismiss.onpointerdown = event => event.preventDefault();
fullscreen.onclick = event => {
    if (panel.hidden) setFullscreen(true);
    else exitFullscreen();
    if (!event.detail && !panel.hidden) panel.focus({ preventScroll: true });
};
panel.onclick = deviceMenu.onclick = () => showToolbar(toolbar.hidden);
if (editor) {
    dockPreview(true);
    showToolbar(false);
}
// A click in an iframe never bubbles to the studio. Catch the first click
// above the preview so closing the toolbar cannot also activate the app.
dismiss.onclick = () => showToolbar(false);
document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) return;
    if (event.target.closest?.('#settings, dialog') || ($('#settings').hidePopover && $('#settings').matches(':popover-open'))) return;
    if (!previewBar.hidden) {
        if (!toolbar.hidden) {
            showToolbar(false);
            deviceMenu.focus({ preventScroll: true });
        }
        return;
    }
    if (panel.hidden) {
        if (embedded) $('#close').click();
        return;
    }
    if (!toolbar.hidden) {
        showToolbar(false);
        panel.focus({ preventScroll: true });
        return;
    }
    exitFullscreen();
    fullscreen.focus({ preventScroll: true });
});
$('#rotate').onpointerdown = event => event.preventDefault();
$('#rotate').onclick = () => {
    if (toolbar.classList.contains('web')) {
        viewport = [viewport[1], viewport[0]];
        updateAddress('web');
        devices.get('web').resize();
        return;
    }
    state.rotated = !state.rotated;
    for (const device of devices.values()) device.resize();
};
function repaint() {
    appearance();
    for (const device of devices.values()) {
        device.resize();
        device.send('theme');
    }
}
if (container && window.MutationObserver) {
    new MutationObserver(() => {
        siteTheme = container.dataset.theme;
        if (state.dark === null) repaint();
    }).observe(container, { attributes: true, attributeFilter: ['data-theme'] });
}
darkPreference?.addEventListener('change', () => {
    if (state.dark === null && !siteTheme) repaint();
});
$('#theme').onclick = () => {
    state.dark = !darkTheme();
    repaint();
};
$('#reload').onclick = () => {
    for (const { card, frame } of devices.values()) if (!card.hidden) reload(frame);
};
addEventListener('message', event => {
    if (event.origin !== location.origin || event.data?.action !== 'keyboardState') return;
    for (const { frame, keyboardState } of devices.values()) {
        if (event.source === frame.contentWindow) keyboardState(!!event.data.visible);
    }
});
function fromAddress() {
    const [tab, size, profile] = location.hash.slice(1).split('/');
    if (tab === 'web') {
        state.browser = mobile(profile) ? profile : defaultBrowser;
        const preset = Object.keys(sizes).find(key => key.toLowerCase() === size);
        if (size === 'browser') selectWebSize(browserSize);
        else if (preset) customSize(webSize(preset));
        else if (/^\d+x\d+$/.test(size)) customSize(size.split('x').map(Number));
        else customSize(webSize(initialWebSize));
    }
    choose(Object.hasOwn(platforms, tab) || tab === 'all' ? tab : 'ios');
}
// The stage can stay the same size in Compare or when the studio is short.
// Track the outer viewport itself, independently of the preview's fit scale.
addEventListener('resize', () => {
    if (state.web !== browserSize) return;
    viewport = webSize(browserSize);
    devices.get('web')?.resize();
});
addEventListener('hashchange', fromAddress);
fromAddress();

// Only the immediate parent can supply a project. Each trusted device shell
// owns an opaque sandbox, and receives the current revision again after reload.
if ((editor || shared) && parent !== window) {
    const ready = shared ? 'crossbind:share-ready' : 'crossbind:playground-ready';
    const deviceReady = shared ? 'crossbind:share-device-ready' : ready;
    const payload = shared ? 'crossbind:share-files' : 'crossbind:playground-project';
    let project, lines = 0;
    addEventListener('message', ({ origin, source, data }) => {
        if (origin !== location.origin || !data || !source) return;
        if (editor && source === parent && data.type === 'crossbind:preview-dismiss' && !previewBar.hidden && !toolbar.hidden) {
            $('#settings').hidePopover?.();
            showToolbar(false);
            return;
        }
        if (source === parent && data.type === payload) {
            const { files, revision, id } = data;
            if (shared) {
                if (project || !(files instanceof Map) || !files.has('index.html')) return;
                project = { type: payload, files };
            } else {
                if (!Number.isSafeInteger(revision) || (project && revision <= project.revision)
                    || typeof id !== 'string' || typeof files?.['main.js'] !== 'string') return;
                project = { type: payload, files, id, revision };
                lines = 0;
            }
            for (const { frame } of devices.values()) frame.contentWindow?.postMessage(project, origin);
            return;
        }
        if (!project) return;
        const sender = Array.from(devices.values()).find(({ frame }) => frame.contentWindow === source);
        if (!sender) return;
        if (data.type === deviceReady) source.postMessage(project, origin);
        if (!editor || sender.card.hidden || data.type !== 'crossbind:playground-log'
            || data.revision !== project.revision || !['log', 'error', 'warn'].includes(data.stream)
            || typeof data.text !== 'string' || lines >= 400) return;
        lines++;
        parent.postMessage({
            type: data.type, revision: data.revision, stream: data.stream, text: data.text.slice(0, 4000),
            platform: sender.frame.dataset.platform,
        }, origin);
    });
    parent.postMessage({ type: ready }, location.origin);
}
