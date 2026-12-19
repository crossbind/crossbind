import mobile from '@crossbind/core-mobile';

export default function branch() {
    return mobile(import.meta.dirname, 'branch', {
        product: { url: 'https://github.com/BranchMetrics/ios-branch-sdk-spm.git', version: '3.15.0', product: 'BranchSDK' },
        className: 'Branch',
        maven: ['io.branch.sdk.android:library:5.22.1'],
    });
}
