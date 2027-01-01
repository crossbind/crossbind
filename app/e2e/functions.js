// The functions of @crossbind/extension-preview by the part of the app they serve: the account's, which every build
// registers, and Projects', which a build without Projects does not (its native/preview.cpp). A test holds each name its
// native sources register to be on one of the two, and each of the two to name nothing else (test/preview.test.mjs).
export const ACCOUNT_FUNCTIONS = Object.freeze([
    'preview.setWords', 'preview.account', 'preview.useAccount', 'preview.signIn', 'preview.openSignInPage', 'preview.signInWithCode', 'preview.signInNumber', 'preview.signOut', 'preview.deleteAccount', 'preview.compile',
]);
export const PROJECTS_FUNCTIONS = Object.freeze([
    'preview.sessions', 'preview.removeSnapshot', 'preview.check', 'preview.open', 'preview.close', 'preview.projects', 'preview.takeBack', 'preview.clearData', 'preview.lookUpTv', 'preview.decideTv',
]);
