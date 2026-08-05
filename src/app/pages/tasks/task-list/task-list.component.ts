import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DashboardSummaryComponent } from './dashboard-summary/dashboard-summary.component';
import { TaskFilterComponent } from './task-filter/task-filter.component';
import { TaskTableComponent } from './task-table/task-table.component';
import { Router } from '@angular/router';
import { TaskService } from '../services/task.service';
import { MatDialog } from '@angular/material/dialog';
import { DeleteDialogComponent } from '../task-form/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, DashboardSummaryComponent, TaskFilterComponent, TaskTableComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {
  constructor(private router: Router, private taskService: TaskService  ,private dialog: MatDialog) { }

  // tasks = this.taskService.tasks;
  tasks = this.taskService.filteredTasks;


  ngOnInit() {
    this.taskService.getTasksList();
  }


  addTask(): void {
    this.router.navigate(['/tasks/add']);
  }
  onEditTask(task: any): void {

    this.router.navigate(['/tasks/edit', task.id]);

  }
  onDeleteTask(task: any): void {

  const dialogRef = this.dialog.open(DeleteDialogComponent, {
    width: '500px',
    data: {
      title: 'Delete Task',
      message: `Are you sure you want to delete "${task.title}"?`
    }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.taskService.deleteTask(task.id);
    }
  });

}

}
