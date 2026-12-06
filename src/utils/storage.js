export function load(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? { ...fallback, ...JSON.parse(raw) } : { ...fallback }; }
  catch { return { ...fallback }; }
}
export function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage penuh/diblokir */ } }

export function createStore(key, defaults) {
  let state = load(key, defaults);
  const subs = new Set();
  const emit = () => { save(key, state); subs.forEach((f) => f()); };
  return {
    get: () => state,
    set(patch) { state = typeof patch === 'function' ? patch(state) : { ...state, ...patch }; emit(); },
    reset() { state = JSON.parse(JSON.stringify(defaults)); emit(); },
    subscribe(f) { subs.add(f); return () => subs.delete(f); }
  };
}
