import { Component, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule, MatButtonModule, MatFormFieldModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent {
  constructor(private taskService: TaskService, private fb: FormBuilder, private router: Router, private route: ActivatedRoute) {
    effect(() => {
      const task = this.taskService.selectedTask();
      if (task) {
        const normalizedTask = {
          ...task,
          dueDate: this.parseDate(task.dueDate)
        };
        this.taskForm.patchValue(normalizedTask);
      }
    });
  }
  taskId!: any;
  taskForm = this.fb.group({
    title: ['', [
      Validators.required,
      Validators.minLength(3)
    ]],
    description: [''],
    status: ['', Validators.required],
    priority: ['', Validators.required],
    dueDate: ['', Validators.required]
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.taskId = params.get('id');
      this.taskForm.reset();
      this.taskService.clearSelectedTask();

      if (this.taskId) {
        this.getView();
      }
    });
  }

  getView() {
    this.taskService.getViewTask(this.taskId);
  }

  onCancel(): void {
    this.taskForm.reset();
    this.taskService.clearSelectedTask();
    this.router.navigate(['/tasks']);
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      return;
    }
    const formValue = this.taskForm.getRawValue();
    const task = {
      ...formValue,
      dueDate: this.formatDate(formValue.dueDate)
    };

    if (this.taskId) {
      this.taskService.updateTask(this.taskId, task);
    } else {
      this.taskService.addTask(task);
    }

    this.taskForm.reset();
    this.taskService.clearSelectedTask();
    this.router.navigate(['/tasks']);
  }

  private parseDate(value: any): Date | null {
    if (!value) {
      return null;
    }

    if (value instanceof Date) {
      return value;
    }

    const parsed = new Date(value);
    return isNaN(parsed.getTime()) ? null : parsed;
  }

  private formatDate(value: any): string {
    if (!value) {
      return '';
    }

    const date = value instanceof Date ? value : new Date(value);

    if (isNaN(date.getTime())) {
      return '';
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}/${month}/${day}`;
  }

}
