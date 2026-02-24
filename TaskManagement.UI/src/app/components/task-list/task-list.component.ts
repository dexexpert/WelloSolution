import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus, TaskPriority, PaginationResponse } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  paginationResponse: PaginationResponse<Task> | null = null;
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  loading = false;
  error: string | null = null;

  // Pagination properties
  currentPage = 1;
  pageSize = 10;

  // Delete functionality removed

  // Filter properties
  statusFilter: string = '';
  searchTerm: string = '';

  // Sort properties
  sortBy: string = 'createdAt';
  sortDirection: 'asc' | 'desc' = 'desc';

  TaskStatus = TaskStatus;
  TaskPriority = TaskPriority;

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.error = null;

    const status = this.statusFilter ? this.statusFilter as TaskStatus : undefined;

    this.taskService.getTasks(status, this.currentPage, this.pageSize).subscribe({
      next: (response) => {
        this.paginationResponse = response;
        this.tasks = response.items;
        this.filteredTasks = response.items; // For now, no client-side filtering with pagination
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load tasks. Please try again.';
        this.loading = false;
        console.error('Error loading tasks:', error);
      }
    });
  }


  onStatusFilterChange(): void {
    this.currentPage = 1; // Reset to first page when filter changes
    this.loadTasks();
  }

  onSearchChange(): void {
    // For now, search is not implemented with server-side pagination
    // This would require updating the backend to support search
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= (this.paginationResponse?.totalPages || 1)) {
      this.currentPage = page;
      this.loadTasks();
    }
  }

  goToNextPage(): void {
    if (this.paginationResponse?.hasNextPage) {
      this.currentPage++;
      this.loadTasks();
    }
  }

  goToPreviousPage(): void {
    if (this.paginationResponse?.hasPreviousPage) {
      this.currentPage--;
      this.loadTasks();
    }
  }

  getPageNumbers(): number[] {
    if (!this.paginationResponse) return [];

    const totalPages = this.paginationResponse.totalPages;
    const currentPage = this.paginationResponse.page;
    const pages: number[] = [];

    // Show max 5 page numbers around current page
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, currentPage + 2);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }

  getPaginationInfo(): string {
    if (!this.paginationResponse) return '';
    return `Page ${this.paginationResponse.page} of ${this.paginationResponse.totalPages} (${this.paginationResponse.totalItems} total)`;
  }

  getStatusBadgeClass(status: TaskStatus): string {
    switch (status) {
      case TaskStatus.Pending:
        return 'badge bg-warning';
      case TaskStatus.InProgress:
        return 'badge bg-primary';
      case TaskStatus.Completed:
        return 'badge bg-success';
      default:
        return 'badge bg-secondary';
    }
  }

  getPriorityBadgeClass(priority: TaskPriority): string {
    switch (priority) {
      case TaskPriority.Low:
        return 'badge bg-info';
      case TaskPriority.Medium:
        return 'badge bg-warning';
      case TaskPriority.High:
        return 'badge bg-danger';
      default:
        return 'badge bg-secondary';
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString();
  }
}