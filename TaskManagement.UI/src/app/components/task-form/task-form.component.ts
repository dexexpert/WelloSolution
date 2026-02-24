import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus, TaskPriority, CreateTaskRequest, UpdateTaskRequest } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit {
  taskForm!: FormGroup;
  isEditMode = false;
  taskId: string | null = null;
  loading = false;
  saving = false;
  error: string | null = null;

  TaskStatus = TaskStatus;
  TaskPriority = TaskPriority;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.taskId;

    if (this.isEditMode && this.taskId) {
      this.loadTask(this.taskId);
    }
  }

  private initializeForm(): void {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(200)]],
      description: ['', [Validators.maxLength(1000)]],
      status: [TaskStatus.Pending, [Validators.required]],
      priority: [TaskPriority.Medium, [Validators.required]],
      dueDate: ['', [Validators.required, this.futureDateValidator]]
    });
  }

  private futureDateValidator(control: any): { [key: string]: any } | null {
    if (!control.value) return null;

    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return selectedDate >= today ? null : { pastDate: true };
  }

  loadTask(id: string): void {
    this.loading = true;
    this.error = null;

    this.taskService.getTask(id).subscribe({
      next: (task) => {
        this.taskForm.patchValue({
          title: task.title,
          description: task.description || '',
          status: task.status,
          priority: task.priority,
          dueDate: this.formatDateForInput(task.dueDate)
        });
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load task. Please try again.';
        this.loading = false;
        console.error('Error loading task:', error);
      }
    });
  }

  private formatDateForInput(date: Date): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      this.saving = true;
      this.error = null;

      const formValue = this.taskForm.value;

      if (this.isEditMode && this.taskId) {
        const updateRequest: UpdateTaskRequest = {
          id: this.taskId,
          title: formValue.title,
          description: formValue.description,
          status: formValue.status,
          priority: formValue.priority,
          dueDate: new Date(formValue.dueDate)
        };

        this.taskService.updateTask(this.taskId, updateRequest).subscribe({
          next: () => {
            this.saving = false;
            this.router.navigate(['/tasks']);
          },
          error: (error) => {
            this.error = 'Failed to update task. Please try again.';
            this.saving = false;
            console.error('Error updating task:', error);
          }
        });
      } else {
        const createRequest: CreateTaskRequest = {
          title: formValue.title,
          description: formValue.description,
          status: formValue.status,
          priority: formValue.priority,
          dueDate: new Date(formValue.dueDate)
        };

        this.taskService.createTask(createRequest).subscribe({
          next: () => {
            this.saving = false;
            this.router.navigate(['/tasks']);
          },
          error: (error) => {
            this.error = 'Failed to create task. Please try again.';
            this.saving = false;
            console.error('Error creating task:', error);
          }
        });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.taskForm.controls).forEach(key => {
      const control = this.taskForm.get(key);
      control?.markAsTouched();
    });
  }

  onCancel(): void {
    this.router.navigate(['/tasks']);
  }

  getFieldError(fieldName: string): string {
    const control = this.taskForm.get(fieldName);
    if (control && control.errors && control.touched) {
      if (control.errors['required']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      }
      if (control.errors['minlength']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${control.errors['minlength'].requiredLength} characters`;
      }
      if (control.errors['maxlength']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must not exceed ${control.errors['maxlength'].requiredLength} characters`;
      }
      if (control.errors['pastDate']) {
        return 'Due date must be in the future';
      }
    }
    return '';
  }
}