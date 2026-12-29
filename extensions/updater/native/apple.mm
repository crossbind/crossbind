#import <Foundation/Foundation.h>

#include "pages.h"

#include <cstdio>

void crossbind::updater::keepOutOfBackups(const std::filesystem::path &folder) {
    @autoreleasepool {
        NSURL *url = [NSURL fileURLWithFileSystemRepresentation:folder.c_str() isDirectory:YES relativeToURL:nil];
        NSError *error = nil;
        if ([url setResourceValue:@YES forKey:NSURLIsExcludedFromBackupKey error:&error]) return;
        std::fprintf(stderr, "crossbind: the updates of the page stay in the backup: %s\n", error.localizedDescription.UTF8String ?: "no reason given");
    }
}
