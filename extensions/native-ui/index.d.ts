export default function nativeUI(): {
    name: 'native-ui';
    contract: 13;
    root: string;
    gives: { 'app:part': Record<'windows' | 'linux' | 'macos' | 'ios' | 'android', {
        sources: string[];
        libraries?: string[];
        frameworks?: string[];
        packages?: string[];
        depends?: string[];
        java?: string;
        class?: string;
    }> };
};
