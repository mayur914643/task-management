import { Component, effect, input, ViewChild, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DeleteDialogComponent } from '../../task-form/delete-dialog/delete-dialog.component';


@Component({
  selector: 'app-task-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatChipsModule, MatPaginatorModule],
  templateUrl: './task-table.component.html',
  styleUrl: './task-table.component.scss'
})
export class TaskTableComponent {
  tasks = input<any[]>([]);
  editTask = output<any>();
  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  constructor(private dialog: MatDialog) {
    effect(() => {

      this.dataSource.data = this.tasks();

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

  deleteTask(task: any): void {

    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      width: '420px',
      disableClose: true,
      data: {
        title: task.title
      }
    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {

        console.log('Delete API Call');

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
