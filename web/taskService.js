export class NotFoundError extends Error { name = 'NotFoundError'; }
export class ValidationError extends Error { name = 'ValidationError'; }

export function validateTask(data, partial = false) {
  const errors = [];
  if ((!partial || 'title' in data) && (typeof data.title !== 'string' || data.title.trim().length < 3))
    errors.push('Title must contain at least 3 characters.');
  if ((!partial || 'priority' in data) && !['low', 'medium', 'high'].includes(data.priority))
    errors.push('Choose a valid priority.');
  if ('done' in data && typeof data.done !== 'boolean') errors.push('Done must be a boolean.');
  return { ok: errors.length === 0, errors };
}

export class TaskService {
  constructor(storage, settings = {}) { this.storage = storage; this.settings = settings; }
  getAll() { return this.storage.find(); }
  getById(id) {
    const task = this.storage.findOneBy('id', Number(id));
    if (!task) throw new NotFoundError('Task not found.');
    return task;
  }
  add(data) {
    const result = validateTask(data);
    if (!result.ok) throw new ValidationError(result.errors.join(' '));
    if (this.getAll().length >= (this.settings.maxTasks ?? Infinity)) throw new Error('Task limit reached.');
    return this.storage.save({ ...data, title: data.title.trim(), done: data.done ?? false,
      createdAt: data.createdAt ?? new Date().toISOString() });
  }
  update(id, data) {
    this.getById(id);
    const result = validateTask(data, true);
    if (!result.ok) throw new ValidationError(result.errors.join(' '));
    return this.storage.update(Number(id), data);
  }
  remove(id) { this.getById(id); return this.storage.delete(Number(id)); }
  tasksOf(userId) { return this.getAll().filter(task => task.userId === userId); }
  async loadSeed(url = './tasks.json') {
    if (this.getAll().length) return this.getAll();
    const response = await fetch(url);
    if (!response.ok) throw new Error('Could not load tasks.');
    for (const task of await response.json()) this.add(task);
    return this.getAll();
  }
}
