import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasksState = signal<any[]>([]);

  tasks = this.tasksState.asReadonly();


  constructor(
    private apiService: ApiService
  ) { }

  getTasks() {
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
              task => task.id !== id
            )
        );

      });

  }


}
