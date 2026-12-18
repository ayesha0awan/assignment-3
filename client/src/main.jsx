import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { store, setTasks, addTask, toggleDone, removeTask } from './store.js';
import { taskService } from './services/index.js';
import { useAsync } from './useAsync.js';
import styles from './TaskItem.module.css';
import './style.css';

function Navbar() {
  return <nav><strong>TaskBoard</strong><Link to="/">Tasks</Link><Link to="/add">Add Task</Link></nav>;
}
function Card({ children }) { return <section className="card">{children}</section>; }
function Badge({ priority }) {
  const colors = { low: '#166534', medium: '#92400e', high: '#b91c1c' };
  return <span className="badge" style={{ background: colors[priority] }}>{priority}</span>;
}
function TaskItem({ id, title, priority, done }) {
  const dispatch = useDispatch();
  function toggle() { taskService.update(id, { done: !done }); dispatch(toggleDone(id)); }
  function remove() { taskService.remove(id); dispatch(removeTask(id)); }
  return <article className={styles.item}>
    <input type="checkbox" checked={done} onChange={toggle} aria-label={'Complete ' + title}/>
    <span className={styles.title + (done ? ' ' + styles.done : '')}>{title}</span>
    <Badge priority={priority}/><button onClick={remove}>Delete</button>
  </article>;
}
function TaskList() {
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.tasks);
  const load = useCallback(async () => { await taskService.loadSeed('/tasks.json'); return taskService.getAll(); }, []);
  const { data, loading, error } = useAsync(load);
  useEffect(() => { if (data) dispatch(setTasks(data)); }, [data, dispatch]);
  const [search, setSearch] = useState('');
  const input = useRef(null);
  useEffect(() => { input.current?.focus(); }, [loading]);
  const filtered = useMemo(() => tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase())), [tasks, search]);
  const doneCount = useMemo(() => tasks.filter(t => t.done).length, [tasks]);
  return <Card><h1>Study tasks</h1>
    {loading ? <p>Loading…</p> : error ? <p role="alert">{error.message}</p> : <>
      <input ref={input} placeholder="Search tasks" value={search} onChange={e => setSearch(e.target.value)}/>
      <p>{doneCount} of {tasks.length} done</p>
      {filtered.map(task => <TaskItem key={task.id} {...task}/>)}
      {!filtered.length && <p>No matching tasks.</p>}
    </>}
  </Card>;
}
function AddForm() {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  function submit(event) {
    event.preventDefault();
    try {
      const task = taskService.add({ title, priority });
      dispatch(addTask(task)); setTitle(''); setError('');
    } catch (e) { setError(e.message); }
  }
  return <Card><h1>Add Task</h1><form onSubmit={submit} noValidate>
    <label>Title<input value={title} onChange={e => setTitle(e.target.value)} required minLength={3}/></label>
    {error && <p role="alert" className="error">{error}</p>}
    <label>Priority<select value={priority} onChange={e => setPriority(e.target.value)}>
      <option>low</option><option>medium</option><option>high</option>
    </select></label><button>Add Task</button>
  </form><Link to="/">View tasks</Link></Card>;
}
function App() {
  return <BrowserRouter><Navbar/><main><Routes>
    <Route path="/" element={<TaskList/>}/><Route path="/add" element={<AddForm/>}/>
    <Route path="*" element={<Link to="/">Back to tasks</Link>}/>
  </Routes></main></BrowserRouter>;
}
createRoot(document.getElementById('root')).render(<Provider store={store}><App/></Provider>);
