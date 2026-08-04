import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule, MatFormFieldModule,MatInputModule, MatSelectModule,  MatButtonModule, MatIconModule],
  templateUrl: './task-filter.component.html',
  styleUrl: './task-filter.component.scss'
})
export class TaskFilterComponent {
 constructor(private fb: FormBuilder) {}

  filterForm = this.fb.group({
    search: [''],
    status: [''],
    priority: ['']
  });
}
