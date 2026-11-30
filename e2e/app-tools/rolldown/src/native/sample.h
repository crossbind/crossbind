#ifndef APP_TOOLS_SAMPLE_H
#define APP_TOOLS_SAMPLE_H

class Sample {
public:
    static int add(int a, int b);
    // The process of the host the page calls, which an app opened anew changes.
    static int pid();
};

#endif
