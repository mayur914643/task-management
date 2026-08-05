import { Component, effect, input, ViewChild, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { DeleteDialogComponent } from '../../task-form/delete-dialog/delete-dialog.component';
import { TaskService } from '../../services/task.service';


@Component({
  selector: 'app-task-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatChipsModule, MatPaginatorModule, MatMenuModule],
  templateUrl: './task-table.component.html',
  styleUrl: './task-table.component.scss'
})
export class TaskTableComponent {
  tasks = input<any[]>([]);
  editTask = output<any>();
  deleteTask = output<any>();
  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  constructor(private dialog: MatDialog, private taskService: TaskService) {
    effect(() => {
      const tasks = [...this.tasks()];
      this.dataSource.data = tasks.reverse();
    });
  }

  displayedColumns: string[] = [
    'title',
    'description',
    'status',
    'priority',
    'dueDate',
    'actions'
  ];

  deletedItem(task: any): void {
    this.deleteTask.emit(task);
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


  ngAfterViewInit() {

    this.dataSource.paginator = this.paginator;

  }
  onEdit(task: any): void {

    this.editTask.emit(task);

  }


}
