import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard-summary',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './dashboard-summary.component.html',
  styleUrl: './dashboard-summary.component.scss'
})
export class DashboardSummaryComponent {
 summary = [
    {
      title: 'Total Tasks',
      count: 15,
      icon: 'assignment',
      class: 'total'
    },
    {
      title: 'Completed',
      count: 8,
      icon: 'task_alt',
      class: 'completed'
    },
    {
      title: 'In Progress',
      count: 4,
      icon: 'pending_actions',
      class: 'progress'
    },
    {
      title: 'Overdue',
      count: 3,
      icon: 'warning',
      class: 'overdue'
    }
  ];

}
