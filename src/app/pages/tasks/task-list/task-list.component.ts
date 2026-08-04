import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DashboardSummaryComponent } from './dashboard-summary/dashboard-summary.component';
import { TaskFilterComponent } from './task-filter/task-filter.component';
import { TaskTableComponent } from './task-table/task-table.component';
import { Router } from '@angular/router';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, DashboardSummaryComponent, TaskFilterComponent, TaskTableComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {
  constructor(private router: Router, private taskService: TaskService) { }

  tasks = this.taskService.tasks;


  ngOnInit() {

    this.taskService.getTasksList();

  }


  addTask(): void {
    this.router.navigate(['/tasks/add']);
  }
  onEditTask(task: any): void {

    this.router.navigate(['/tasks/edit', task.id]);

  }

}
