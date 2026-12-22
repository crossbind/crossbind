export interface NativeUIOptions {
    /** iOS's swipe between the entries of the page's history. Defaults to true. */
    historySwipe?: boolean;
}
export default function nativeUI(options?: NativeUIOptions): {
    name: 'native-ui';
    contract: 13;
    root: string;
    gives: { 'app:part': { options: Required<NativeUIOptions> } & Record<'windows' | 'linux' | 'macos' | 'ios' | 'android', {
        sources: string[];
        libraries?: string[];
        frameworks?: string[];
        packages?: string[];
        depends?: string[];
        java?: string;
        class?: string;
    }> };
};
