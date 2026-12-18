import { tasks } from './tasks.js';

const form = document.querySelector('#task-form');
const title = document.querySelector('#title');
const priority = document.querySelector('#priority');
const error = document.querySelector('#title-error');
const counter = document.querySelector('#counter');
const list = document.querySelector('#task-list');

function render() {
  list.replaceChildren();
  for (const task of tasks) {
    const item = document.createElement('li');
    item.className = 'list-group-item d-flex justify-content-between align-items-center';
    const label = document.createElement('button');
    label.type = 'button';
    label.className = 'btn text-start' + (task.done ? ' done' : '');
    label.textContent = `${task.title} · ${task.priority}`;
    label.setAttribute('aria-pressed', String(task.done));
    label.addEventListener('click', () => { task.done = !task.done; render(); });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'btn btn-outline-danger btn-sm';
    remove.textContent = 'Delete';
    remove.addEventListener('click', () => { tasks.splice(tasks.indexOf(task), 1); render(); });
    item.append(label, remove);
    list.append(item);
  }
}
title.addEventListener('input', () => {
  counter.textContent = `${title.value.length} characters`;
  error.textContent = '';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const value = title.value.trim();
  if (value.length < 3) {
    error.textContent = 'Title must contain at least 3 characters.';
    title.focus();
    return;
  }
  tasks.push({ title: value, priority: priority.value, done: false });
  form.reset();
  error.textContent = '';
  counter.textContent = '0 characters';
  render();
});
render();
