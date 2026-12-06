import { useSyncExternalStore } from 'react';
import { createStore } from '../utils/storage';

export const DEFAULT_PROGRESS = { coins: 0, earned: 0, xp: 0, unlocked: 1, completed: [], history: [], doorsOpened: 0 };
export const progressStore = createStore('luckydoors.progress', DEFAULT_PROGRESS);

export const gameActions = {
  recordOpen({ levelId, doorId, rewardId, coins }) {
    progressStore.set((s) => ({
      ...s, coins: s.coins + coins, earned: s.earned + coins, xp: s.xp + 10, doorsOpened: s.doorsOpened + 1,
      history: [{ levelId, doorId, rewardId, coins, t: Date.now() }, ...s.history].slice(0, 100)
    }));
  },
  completeLevel(levelId) {
    const first = !progressStore.get().completed.includes(levelId);
    const bonus = first ? levelId * 100 : 0;
    progressStore.set((s) => ({
      ...s, xp: s.xp + bonus, completed: [...new Set([...s.completed, levelId])],
      unlocked: Math.min(5, Math.max(s.unlocked, levelId + 1))
    }));
    return { first, bonus, unlockedNext: first && levelId < 5 };
  }
};
export function useGameProgress() {
  const progress = useSyncExternalStore(progressStore.subscribe, progressStore.get);
  return { progress, ...gameActions, reset: () => progressStore.reset() };
}
export const playerLevel = (xp) => 1 + Math.floor(xp / 150);
