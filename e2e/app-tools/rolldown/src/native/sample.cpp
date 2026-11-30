#include "sample.h"

#include <unistd.h>

int Sample::add(int a, int b) { return a + b; }

int Sample::pid() { return static_cast<int>(getpid()); }
