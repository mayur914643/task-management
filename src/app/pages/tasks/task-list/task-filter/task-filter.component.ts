import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'
import { ReactiveFormsModule, FormBuilder, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { TaskService } from '../../services/task.service';
import { model, effect } from '@angular/core';
@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatIconModule,FormsModule,],
  templateUrl: './task-filter.component.html',
  styleUrl: './task-filter.component.scss'
})
export class TaskFilterComponent {

  showAdvancedFilters = false;

  constructor(private fb: FormBuilder, private taskService: TaskService) {}

  ngOnInit(): void {
    this.filterForm.valueChanges.subscribe(value => {
      this.taskService.updateSearch(value.search ?? '');
      this.taskService.updateStatus(value.status ?? '');
      this.taskService.updatePriority(value.priority ?? '');
    });
  }

  filterForm = this.fb.group({
    search: [''],
    status: [''],
    priority: ['']
  });

  toggleFilters(): void {
    this.showAdvancedFilters = !this.showAdvancedFilters;
  }

  reset(): void {
    this.filterForm.reset({
      search: '',
      status: '',
      priority: ''
    });
  }
}
