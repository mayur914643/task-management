import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-dashboard-summary',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './dashboard-summary.component.html',
  styleUrl: './dashboard-summary.component.scss'
})
export class DashboardSummaryComponent {

  constructor(private taskService: TaskService) { }

  stats = this.taskService.dashboardStats;
  summary = computed(() => [

    {
      title: 'Total Tasks',
      count: this.stats().total,
      icon: 'assignment',
      class: 'total'
    },

    {
      title: 'Completed',
      count: this.stats().completed,
      icon: 'task_alt',
      class: 'completed'
    },

    {
      title: 'In Progress',
      count: this.stats().inProgress,
      icon: 'pending_actions',
      class: 'progress'
    },

    {
      title: 'Overdue',
      count: this.stats().overdue,
      icon: 'schedule',
      class: 'overdue'
    }

  ]);

}
