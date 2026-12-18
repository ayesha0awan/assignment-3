import { configureStore, createSlice } from '@reduxjs/toolkit';
const slice = createSlice({
  name: 'tasks', initialState: [],
  reducers: {
    setTasks: (_, action) => action.payload,
    addTask: (state, action) => { state.push(action.payload); },
    toggleDone: (state, action) => {
      const task = state.find(item => item.id === action.payload);
      if (task) task.done = !task.done;
    },
    removeTask: (state, action) => state.filter(item => item.id !== action.payload)
  }
});
export const { setTasks, addTask, toggleDone, removeTask } = slice.actions;
export const store = configureStore({ reducer: { tasks: slice.reducer } });
