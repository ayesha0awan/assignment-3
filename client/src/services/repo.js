export class MemoryStorage {
  constructor() { this.items = []; }
  find() { return this.items.map(item => ({ ...item })); }
  findOneBy(field, value) { return this.find().find(item => item[field] === value); }
  save(item) {
    const id = Math.max(0, ...this.items.map(entry => Number(entry.id))) + 1;
    const saved = { ...item, id };
    this.items.push(saved);
    return { ...saved };
  }
  update(id, data) {
    const index = this.items.findIndex(item => item.id === id);
    if (index < 0) return undefined;
    this.items[index] = { ...this.items[index], ...data, id };
    return { ...this.items[index] };
  }
  delete(id) {
    const index = this.items.findIndex(item => item.id === id);
    if (index < 0) return false;
    this.items.splice(index, 1);
    return true;
  }
}

export class LocalStorageRepo {
  constructor(key, storage = localStorage) { this.key = key; this.storage = storage; }
  find() { return JSON.parse(this.storage.getItem(this.key) || '[]'); }
  findOneBy(field, value) { return this.find().find(item => item[field] === value); }
  write(items) { this.storage.setItem(this.key, JSON.stringify(items)); }
  save(item) {
    const items = this.find();
    const id = Math.max(0, ...items.map(entry => Number(entry.id))) + 1;
    const saved = { ...item, id };
    this.write([...items, saved]);
    return saved;
  }
  update(id, data) {
    const items = this.find();
    const index = items.findIndex(item => item.id === id);
    if (index < 0) return undefined;
    items[index] = { ...items[index], ...data, id };
    this.write(items);
    return items[index];
  }
  delete(id) {
    const items = this.find();
    const remaining = items.filter(item => item.id !== id);
    this.write(remaining);
    return remaining.length !== items.length;
  }
}

export class Task {
  constructor(title, priority = 'medium', userId = null) {
    Object.assign(this, { title, priority, userId, done: false, createdAt: new Date().toISOString() });
  }
}
