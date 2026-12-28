import { applePlatform } from '@crossbind/core-mobile/swiftui';

export { swiftui } from '@crossbind/core-mobile/swiftui';

export default function watchos() {
    return applePlatform('watchos', import.meta.dirname);
}
