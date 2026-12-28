import { applePlatform } from '@crossbind/core-mobile/swiftui';

export { swiftui } from '@crossbind/core-mobile/swiftui';

export default function visionos() {
    return applePlatform('visionos', import.meta.dirname);
}
