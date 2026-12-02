export function claim(lock: { current: boolean }): boolean;
export function release(lock: { current: boolean }): void;
