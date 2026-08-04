import { Injectable, signal } from '@angular/core';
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

  deleteTask(id: number) {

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

        },error: (err) => {
          console.log(err);
        }
      });
  }

}
