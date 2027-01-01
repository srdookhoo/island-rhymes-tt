// True only inside the iOS/Android store build, never in a browser.
// window.base44App is injected by the shell; older builds fall back to the
// base44_native=1 flag saved from the URL the app was first opened with.
const launchedNative =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('base44_native') === '1';

export function isNativeApp() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.base44App) || launchedNative;
}

export function nativePlatform() {
  if (typeof window === 'undefined') return undefined;
  return window.base44App?.platform;
}