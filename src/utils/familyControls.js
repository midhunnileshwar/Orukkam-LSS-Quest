// These controls belong to this browser's learner profile, separate from the teacher PIN.
export const PARENT_KEY = 'orukkam_parent_pin_v1';
export const CLOCK_KEY = 'orukkam_play_clock_v1';
export const MINUTE = 60000;
export const PLAY_MS = 20 * MINUTE;
export const BREAK_MS = 5 * MINUTE;
export const EXTRA_MINUTES = [5, 10, 15];

function serial(key, action) {
  return navigator.locks?.request
    ? navigator.locks.request(key, action)
    : Promise.resolve().then(action);
}

const validPin = (pin) => /^\d{4}$/.test(pin);
const hex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
async function digest(pin, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 },
    key,
    256
  );
  return hex(new Uint8Array(bits));
}
export function hasParentPin() {
  return localStorage.getItem(PARENT_KEY) !== null;
}
export async function registerPin(pin, repeat) {
  if (!validPin(pin)) return 'format';
  if (pin !== repeat) return 'mismatch';
  return serial(PARENT_KEY, async () => {
    if (hasParentPin()) return 'exists';
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hash = await digest(pin, salt);
    if (hasParentPin()) return 'exists';
    localStorage.setItem(
      PARENT_KEY,
      JSON.stringify({ salt: hex(salt), hash, failures: 0, until: 0 })
    );
    return 'ok';
  });
}
export function withParentPin(pin, action) {
  return serial(PARENT_KEY, async () => {
    const saved = localStorage.getItem(PARENT_KEY);
    if (!saved) return 'missing';
    const record = JSON.parse(saved);
    if (record.until > Date.now()) return 'locked';
    if (!validPin(pin)) return 'format';
    const salt = Uint8Array.from(record.salt.match(/../g), (part) => parseInt(part, 16));
    const match = (await digest(pin, salt)) === record.hash;
    if (saved !== localStorage.getItem(PARENT_KEY)) return 'retry';
    record.failures = match ? 0 : (record.until ? 0 : record.failures) + 1;
    record.until = record.failures >= 5 ? Date.now() + MINUTE : 0;
    localStorage.setItem(PARENT_KEY, JSON.stringify(record));
    if (!match) return record.until ? 'locked' : 'incorrect';
    await action();
    return 'ok';
  });
}

export function freshClock(now) {
  return { remaining: PLAY_MS, breakUntil: 0, countedThrough: now };
}
export function readClock(now = Date.now()) {
  const value = JSON.parse(localStorage.getItem(CLOCK_KEY) || 'null');
  return value &&
    Number.isFinite(value.remaining) &&
    Number.isFinite(value.breakUntil) &&
    Number.isFinite(value.countedThrough)
    ? value
    : freshClock(now);
}
// Each visible interval is counted once, even if two windows show the game.
export function advanceClock(state, now, visibleSince) {
  if (state.breakUntil) {
    if (now < state.breakUntil) return state;
    state = freshClock(state.breakUntil);
  }
  if (visibleSince === null) return state;
  const start = Math.min(now, Math.max(state.countedThrough, visibleSince));
  const elapsed = now - start;
  const remaining = Math.max(0, state.remaining - elapsed);
  if (!remaining) return { remaining: 0, breakUntil: now + BREAK_MS, countedThrough: now };
  return { remaining, breakUntil: 0, countedThrough: now };
}
export function tickClock(start, now) {
  return serial(CLOCK_KEY, () => {
    const state = readClock(start ?? now);
    if (!hasParentPin() || now < state.countedThrough) return state;
    const next = advanceClock(state, now, start);
    if (next !== state) localStorage.setItem(CLOCK_KEY, JSON.stringify(next));
    return next;
  });
}
export function extendClock(pin, minutes) {
  if (!EXTRA_MINUTES.includes(minutes)) return Promise.resolve('retry');
  return withParentPin(pin, () =>
    serial(CLOCK_KEY, () => {
      const now = Date.now();
      if (readClock(now).breakUntil <= now) return;
      localStorage.setItem(
        CLOCK_KEY,
        JSON.stringify({ remaining: minutes * MINUTE, breakUntil: 0, countedThrough: now })
      );
    })
  );
}
