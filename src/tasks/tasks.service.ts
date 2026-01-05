import { Injectable } from '@nestjs/common';
import { Task } from './task.interface';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  create(task: Task): Task {
    this.tasks.push(task);
    return task;
  }

  findAll(): Task[] {
    return this.tasks;
  }

  update(id: number, task: Task): Task {
    this.tasks[id] = task;
    return task;
  }

  delete(id: number) {
    this.tasks.splice(id, 1);
    return { message: 'Task deleted' };
  }
}
