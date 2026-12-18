export const tasks = [
  { title: 'Read chapter', priority: 'high', done: false },
  { title: 'Review notes', priority: 'medium', done: false },
  { title: 'Organize desk', priority: 'low', done: true },
  { title: 'Finish slides', priority: 'high', done: false },
  { title: 'Practice JavaScript', priority: 'medium', done: false },
  { title: 'Plan week', priority: 'low', done: true }
];

export function countByPriority(items) {
  const counts = { low: 0, medium: 0, high: 0 };
  for (const { priority } of items) counts[priority]++;
  return counts;
}
export const pendingTitles = items => items.filter(item => !item.done).map(item => item.title);
export class Task {
  constructor(title, priority, done = false) {
    Object.assign(this, { title, priority, done });
  }
  toString() { return `${this.title} (${this.priority})`; }
}
export const addTask = (items, task) => [...items, task];
export const sum = (...nums) => nums.reduce((total, n) => total + n, 0);
export const status = task => task.done ? 'Done' : 'Pending';
// Before var a is assigned, console.log(a) prints undefined because var is hoisted.
// Before let b is declared, console.log(b) throws ReferenceError due to the temporal dead zone.
export function loadWithCallback(cb) { setTimeout(() => cb(tasks), 100); }
export function loadWithPromise() { return new Promise(resolve => loadWithCallback(resolve)); }
export async function loadAsync() {
  try { return await loadWithPromise(); }
  catch (error) { console.error(error); throw error; }
}
