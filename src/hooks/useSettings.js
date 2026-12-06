import { useSyncExternalStore } from 'react';
import { createStore } from '../utils/storage';
export const DEFAULT_SETTINGS = { sfx: true, music: false, anim: true };
export const settingsStore = createStore('luckydoors.settings', DEFAULT_SETTINGS);
export function useSettings() {
  const settings = useSyncExternalStore(settingsStore.subscribe, settingsStore.get);
  return { settings, update: (p) => settingsStore.set(p), reset: () => settingsStore.reset() };
}
