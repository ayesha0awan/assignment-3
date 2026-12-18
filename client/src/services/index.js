import { LocalStorageRepo } from './repo.js';
import { TaskService } from './taskService.js';
export const taskService = new TaskService(new LocalStorageRepo('taskboard.tasks'), { maxTasks: 20 });
