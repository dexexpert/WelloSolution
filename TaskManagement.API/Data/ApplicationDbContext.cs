using Microsoft.EntityFrameworkCore;
using TaskManagement.API.Models;
using TaskItem = TaskManagement.API.Models.Task;
using TaskStatusEnum = TaskManagement.API.Models.TaskStatus;
using TaskPriorityEnum = TaskManagement.API.Models.TaskPriority;

namespace TaskManagement.API.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<TaskItem> Tasks { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Seed data
        var task1Id = Guid.NewGuid();
        var task2Id = Guid.NewGuid();
        var task3Id = Guid.NewGuid();

        modelBuilder.Entity<TaskItem>().HasData(
            new TaskItem
            {
                Id = task1Id,
                Title = "Complete project setup",
                Description = "Set up the basic project structure for the task management system",
                Status = TaskStatusEnum.InProgress,
                Priority = TaskPriorityEnum.High,
                DueDate = DateTime.UtcNow.AddDays(7),
                CreatedAt = DateTime.UtcNow.AddDays(-2),
                UpdatedAt = DateTime.UtcNow.AddDays(-1)
            },
            new TaskItem
            {
                Id = task2Id,
                Title = "Implement user authentication",
                Description = "Add user login and registration functionality",
                Status = TaskStatusEnum.Pending,
                Priority = TaskPriorityEnum.Medium,
                DueDate = DateTime.UtcNow.AddDays(14),
                CreatedAt = DateTime.UtcNow.AddDays(-1),
                UpdatedAt = DateTime.UtcNow.AddDays(-1)
            },
            new TaskItem
            {
                Id = task3Id,
                Title = "Write unit tests",
                Description = "Create comprehensive unit tests for the API endpoints",
                Status = TaskStatusEnum.Pending,
                Priority = TaskPriorityEnum.Low,
                DueDate = DateTime.UtcNow.AddDays(21),
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            }
        );
    }
}