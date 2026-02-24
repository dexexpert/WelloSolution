import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TaskService } from './task.service';
import { Task, TaskStatus, TaskPriority, PaginationResponse } from '../models/task.model';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;
  const apiUrl = 'https://localhost:5001/api/tasks';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TaskService]
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getTasks', () => {
    it('should return paginated tasks without filters', () => {
      const mockResponse: PaginationResponse<Task> = {
        items: [
          {
            id: '1',
            title: 'Test Task',
            description: 'Test Description',
            status: TaskStatus.Pending,
            priority: TaskPriority.Medium,
            dueDate: new Date('2024-02-01'),
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ],
        page: 1,
        pageSize: 10,
        totalItems: 1,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false
      };

      service.getTasks().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${apiUrl}?page=1&pageSize=10`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should return tasks with status filter', () => {
      const mockResponse: PaginationResponse<Task> = {
        items: [],
        page: 1,
        pageSize: 10,
        totalItems: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false
      };

      service.getTasks(TaskStatus.Pending).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${apiUrl}?page=1&pageSize=10&status=Pending`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should return tasks with custom pagination', () => {
      const mockResponse: PaginationResponse<Task> = {
        items: [],
        page: 2,
        pageSize: 5,
        totalItems: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false
      };

      service.getTasks(undefined, 2, 5).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${apiUrl}?page=2&pageSize=5`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getTask', () => {
    it('should return a single task', () => {
      const mockTask: Task = {
        id: '1',
        title: 'Test Task',
        description: 'Test Description',
        status: TaskStatus.Pending,
        priority: TaskPriority.Medium,
        dueDate: new Date('2024-02-01'),
        createdAt: new Date(),
        updatedAt: new Date()
      };

      service.getTask('1').subscribe(task => {
        expect(task).toEqual(mockTask);
      });

      const req = httpMock.expectOne(`${apiUrl}/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockTask);
    });
  });

  describe('createTask', () => {
    it('should create a new task', () => {
      const createRequest = {
        title: 'New Task',
        description: 'New Description',
        status: TaskStatus.Pending,
        priority: TaskPriority.Medium,
        dueDate: new Date('2024-02-01')
      };

      const mockResponse: Task = {
        ...createRequest,
        id: '1',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      service.createTask(createRequest).subscribe(task => {
        expect(task).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(createRequest);
      req.flush(mockResponse);
    });
  });

  describe('updateTask', () => {
    it('should update an existing task', () => {
      const updateRequest = {
        id: '1',
        title: 'Updated Task',
        description: 'Updated Description',
        status: TaskStatus.InProgress,
        priority: TaskPriority.High,
        dueDate: new Date('2024-02-01')
      };

      service.updateTask('1', updateRequest).subscribe(response => {
        expect(response).toBeUndefined();
      });

      const req = httpMock.expectOne(`${apiUrl}/1`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(updateRequest);
      req.flush(null);
    });
  });

  describe('deleteTask', () => {
    it('should delete a task', () => {
      service.deleteTask('1').subscribe(response => {
        expect(response).toBeUndefined();
      });

      const req = httpMock.expectOne(`${apiUrl}/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });
});