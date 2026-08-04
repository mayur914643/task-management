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
        this.taskForm.patchValue(task);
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
    this.taskId = this.route.snapshot.paramMap.get('id')
    this.getView()
  }

  getView() {
    this.taskService.getViewTask(this.taskId);
  }

  onCancel(): void {
    this.router.navigate(['/tasks']);
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      return;
    }
    const task = this.taskForm.getRawValue();
    if (this.taskId) {

      this.taskService.updateTask(this.taskId, task);

    } else {

      this.taskService.addTask(task);

    }
    this.router.navigate(['/tasks']);
  }

}
