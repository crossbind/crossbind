#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebasePerformance;

void crossbind_extension_firebase_performance(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "firebase-performance", {"startTrace", "incrementMetric", "stopTrace", "setEnabled"}, CBFirebasePerformance);
}
