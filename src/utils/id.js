// Small unique id generator that works in every browser (even over plain http on a phone).
export function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
