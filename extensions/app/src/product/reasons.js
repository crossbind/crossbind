export const REASONS_PAGE = 'https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api';
// Apple's reasons an app may give, in short; that page has their rules. 0A2A.1 and C56D.1 are for third-party SDKs alone.
export const REASONS = {
    'DDA9.1': 'to show file timestamps to the user; they stay on the device',
    'C617.1': "for the timestamps, size or other metadata of files in the app's container, app group container or CloudKit container",
    '3B52.1': 'for those of files or folders the user granted access to, as with a document picker',
    '35F9.1': 'to measure the time between events in the app, or for timers; only that time may leave the device',
    '8FFB.1': "to turn the times of the app's events into absolute timestamps, which may leave the device; the boot time may not",
    '3D61.1': 'in an optional bug report the user chooses to send, which shows it prominently',
    '85F4.1': 'to show disk space to the user; it stays on the device',
    'E174.1': 'to check for space before writing files, or to delete files when space runs low, in a way the user notices; it stays on the device',
    '7D9E.1': 'in an optional bug report the user chooses to send, which shows it prominently',
    'B728.1': 'in a health research app, to tell participants that low disk space hampers the research',
    '3EC4.1': 'in a custom keyboard app, to find the keyboards active on the device',
    '54BD.1': 'to show the right interface for the active keyboard in text fields, in a way the user notices; it stays on the device',
    'CA92.1': 'for information only the app itself reads and writes',
    '1C8F.1': "for information only the apps and extensions of the app's App Group read and write",
    'AC6B.1': 'for the managed app configuration MDM sets, or the feedback MDM reads',
};
