import { applePlatform } from '@crossbind/core-mobile/swiftui';

export { swiftui } from '@crossbind/core-mobile/swiftui';

export default function tvos() {
    return applePlatform('tvos', import.meta.dirname);
}
