import { computed, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasksState = signal<any[]>([]);
  tasks = this.tasksState.asReadonly();

  private selectedTaskState = signal<any | null>(null);
  selectedTask = this.selectedTaskState.asReadonly();

  private filterState = signal({
    search: '',
    status: '',
    priority: ''
  });

  filter = this.filterState.asReadonly();
  filteredTasks = computed(() => {

    const tasks = this.tasks();

    const filter = this.filter();

    return tasks.filter(task => {

      const matchesSearch =
        !filter.search ||
        task.title.toLowerCase().includes(filter.search.toLowerCase());

      const matchesStatus =
        !filter.status ||
        task.status === filter.status;

      const matchesPriority =
        !filter.priority ||
        task.priority === filter.priority;

      return matchesSearch && matchesStatus && matchesPriority;

    });

  });

  constructor(
    private apiService: ApiService
  ) { }

  getTasksList() {
    this.apiService.getCall('tasks')
      .subscribe({
        next: (res) => {
          this.tasksState.set(res);
        },
        error: (err) => {
          console.log(err);
        }

      });

  }
  addTask(task: any) {
    this.apiService.postCall('tasks', task)
      .subscribe({
        next: (res) => {
          this.tasksState.update(
            (tasks) => [
              ...tasks,
              res
            ]
          );
        }
      });
  }

  deleteTask(id: any) {

    this.apiService.deleteCall(`tasks/${id}`)
      .subscribe(() => {

        this.tasksState.update(
          tasks =>
            tasks.filter(
              task => task.id != id
            )
        );

      });

  }
  getViewTask(id: number): void {

    this.apiService.getCall(`tasks/${id}`)
      .subscribe({
        next: (res) => {
          this.selectedTaskState.set(res);
        },
        error: (err) => {
          console.log(err);
        }
      });

  }

  updateTask(id: number, task: any): void {
    this.apiService.putCall(`tasks/${id}`, task)
      .subscribe({
        next: (updatedTask) => {
          this.tasksState.update(tasks =>
            tasks.map(item =>
              item.id == id ? updatedTask : item
            )
          );

        }, error: (err) => {
          console.log(err);
        }
      });
  }

  updateSearch(search: string): void {

    this.filterState.update(filter => ({
      ...filter,
      search
    }));

  }
  updateStatus(status: string): void {

    this.filterState.update(filter => ({
      ...filter,
      status
    }));

  }

  updatePriority(priority: string): void {

    this.filterState.update(filter => ({
      ...filter,
      priority
    }));

  }

  dashboardStats = computed(() => {

    const tasks = this.tasks()

    return {
      total: tasks.length,
      todo: tasks.filter(task => task.status == 'todo').length,
      inProgress: tasks.filter(task => task.status == 'in-progress').length,
      completed: tasks.filter(task => task.status == 'completed').length
    };

  });
}
