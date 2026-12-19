#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBRevenueCat;

extern "C" crossbind::mobile::Stream CBRevenueCatWatch;

void crossbind_extension_revenuecat(crossbind::Registry &registry) {
    crossbind::mobile::watch(registry, "revenuecat", {"onCustomerInfoChanged"}, CBRevenueCatWatch);
    crossbind::mobile::bind(registry, "revenuecat", {"configure", "getOfferings", "getCustomerInfo", "purchase", "restorePurchases", "logIn", "logOut"}, CBRevenueCat);
}
