// The app's LbMotion durations (seconds) and easings, for Motion. Same values as the --dur-* and
// --ease-* custom properties in app/globals.css (D-23); change both together.
export const dur = { quick: 0.12, page: 0.22, settle: 0.6, draw: 1.6 } as const;
export const easeInk = [0.2, 0.8, 0.2, 1] as const;
export const easePencil = [0.45, 0, 0.2, 1] as const;
