export function claim(lock) {
  if (lock.current === true) return false;
  lock.current = true;
  return true;
}

export function release(lock) {
  lock.current = false;
}
