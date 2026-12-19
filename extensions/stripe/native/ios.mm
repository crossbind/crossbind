#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBStripe;

void crossbind_extension_stripe(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "stripe", {"initialize", "presentPaymentSheet"}, CBStripe);
}
