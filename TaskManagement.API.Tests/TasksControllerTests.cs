using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManagement.API.Controllers;
using TaskManagement.API.Data;
using TaskManagement.API.Models;
using Xunit;

namespace TaskManagement.API.Tests;

public class TasksControllerTests : IDisposable
{
    private readonly ApplicationDbContext _context;
    private readonly TasksController _controller;

    public TasksControllerTests()
    {
        var options = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;

        _context = new ApplicationDbContext(options);
        _controller = new TasksController(_context, null!);
    }

    [Fact]
    public async Task GetTasks_ReturnsAllTasks()
    {
        // Arrange
        var task1 = new Task
        {
            Id = Guid.NewGuid(),
            Title = "Test Task 1",
            Description = "Description 1",
            Status = TaskStatus.Pending,
            Priority = TaskPriority.Medium,
            DueDate = DateTime.UtcNow.AddDays(1),
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        var task2 = new Task
        {
            Id = Guid.NewGuid(),
            Title = "Test Task 2",
            Description = "Description 2",
            Status = TaskStatus.InProgress,
            Priority = TaskPriority.High,
            DueDate = DateTime.UtcNow.AddDays(2),
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.Tasks.AddRange(task1, task2);
        await _context.SaveChangesAsync();

        // Act
        var result = await _controller.GetTasks();

        // Assert
        var actionResult = Assert.IsType<ActionResult<IEnumerable<TaskDto>>>(result);
        var okResult = Assert.IsType<OkObjectResult>(actionResult.Result);
        var tasks = Assert.IsAssignableFrom<IEnumerable<TaskDto>>(okResult.Value);
        Assert.Equal(2, tasks.Count());
    }

    [Fact]
    public async Task GetTasks_WithStatusFilter_ReturnsFilteredTasks()
    {
        // Arrange
        var task1 = new Task
        {
            Id = Guid.NewGuid(),
            Title = "Pending Task",
            Status = TaskStatus.Pending,
            Priority = TaskPriority.Medium,
            DueDate = DateTime.UtcNow.AddDays(1),
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        var task2 = new Task
        {
            Id = Guid.NewGuid(),
            Title = "In Progress Task",
            Status = TaskStatus.InProgress,
            Priority = TaskPriority.High,
            DueDate = DateTime.UtcNow.AddDays(2),
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.Tasks.AddRange(task1, task2);
        await _context.SaveChangesAsync();

        // Act
        var result = await _controller.GetTasks(TaskStatus.Pending);

        // Assert
        var actionResult = Assert.IsType<ActionResult<IEnumerable<TaskDto>>>(result);
        var okResult = Assert.IsType<OkObjectResult>(actionResult.Result);
        var tasks = Assert.IsAssignableFrom<IEnumerable<TaskDto>>(okResult.Value);
        Assert.Single(tasks);
        Assert.Equal("Pending Task", tasks.First().Title);
    }

    [Fact]
    public async Task GetTask_WithValidId_ReturnsTask()
    {
        // Arrange
        var taskId = Guid.NewGuid();
        var task = new Task
        {
            Id = taskId,
            Title = "Test Task",
            Description = "Test Description",
            Status = TaskStatus.Pending,
            Priority = TaskPriority.Medium,
            DueDate = DateTime.UtcNow.AddDays(1),
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        // Act
        var result = await _controller.GetTask(taskId);

        // Assert
        var actionResult = Assert.IsType<ActionResult<TaskDto>>(result);
        var okResult = Assert.IsType<OkObjectResult>(actionResult.Result);
        var returnedTask = Assert.IsType<TaskDto>(okResult.Value);
        Assert.Equal(taskId, returnedTask.Id);
        Assert.Equal("Test Task", returnedTask.Title);
    }

    [Fact]
    public async Task GetTask_WithInvalidId_ReturnsNotFound()
    {
        // Act
        var result = await _controller.GetTask(Guid.NewGuid());

        // Assert
        var actionResult = Assert.IsType<ActionResult<TaskDto>>(result);
        Assert.IsType<NotFoundObjectResult>(actionResult.Result);
    }

    [Fact]
    public async Task CreateTask_WithValidData_ReturnsCreatedTask()
    {
        // Arrange
        var createDto = new CreateTaskDto
        {
            Title = "New Task",
            Description = "New Description",
            Status = TaskStatus.Pending,
            Priority = TaskPriority.Medium,
            DueDate = DateTime.UtcNow.AddDays(1)
        };

        // Act
        var result = await _controller.CreateTask(createDto);

        // Assert
        var actionResult = Assert.IsType<ActionResult<TaskDto>>(result);
        var createdResult = Assert.IsType<CreatedAtActionResult>(actionResult.Result);
        var returnedTask = Assert.IsType<TaskDto>(createdResult.Value);
        Assert.Equal("New Task", returnedTask.Title);
        Assert.Equal("New Description", returnedTask.Description);
    }

    [Fact]
    public async Task CreateTask_WithPastDueDate_ReturnsBadRequest()
    {
        // Arrange
        var createDto = new CreateTaskDto
        {
            Title = "Invalid Task",
            Description = "Past due date",
            Status = TaskStatus.Pending,
            Priority = TaskPriority.Medium,
            DueDate = DateTime.UtcNow.AddDays(-1) // Past date
        };

        // Act
        var result = await _controller.CreateTask(createDto);

        // Assert
        var actionResult = Assert.IsType<ActionResult<TaskDto>>(result);
        Assert.IsType<BadRequestObjectResult>(actionResult.Result);
    }

    public void Dispose()
    {
        _context.Database.EnsureDeleted();
        _context.Dispose();
    }
}