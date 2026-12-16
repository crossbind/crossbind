// The page e2e/app-projects/e2e/run.mjs previews: what its checks read comes from preview-check.js, and the
// extension's page module imports @crossbind/extension-app/page from a module Vite's dependency optimizer bundles.
import '@crossbind/extension-clipboard/page';
import { checkPreview } from './preview-check.js';

checkPreview();
