import back from '@crossbind/extension-back';
import dialog from '@crossbind/extension-dialog';
import files from '@crossbind/extension-files';
import instance from '@crossbind/extension-instance';
import language from '@crossbind/extension-language';
import links from '@crossbind/extension-links';
import menu from '@crossbind/extension-menu';
import pageDialogs from '@crossbind/extension-page-dialogs';
import pageDownloads from '@crossbind/extension-page-downloads';
import pageDrops from '@crossbind/extension-page-drops';
import pageFeel from '@crossbind/extension-page-feel';
import pageFiles from '@crossbind/extension-page-files';
import pageLocation from '@crossbind/extension-page-location';
import pageNavigation from '@crossbind/extension-page-navigation';
import pagePermissions from '@crossbind/extension-page-permissions';
import power from '@crossbind/extension-power';
import shell from '@crossbind/extension-shell';

export const builtins = () => [
    back(), dialog(), files(), instance(), language(), links(), menu(), pageDialogs(), pageDownloads(),
    pageDrops(), pageFeel(), pageFiles(), pageLocation(), pageNavigation(), pagePermissions(), power(), shell(),
];
