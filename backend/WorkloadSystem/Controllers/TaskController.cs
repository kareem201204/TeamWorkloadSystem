using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorkloadSystem.Models;
using TaskModel = WorkloadSystem.Models.Task;
using WorkloadSystem.DTOs;

namespace WorkloadSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TasksController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/tasks
        [HttpGet]
        public async Task<IActionResult> GetTasks()
        {
            var tasks = await _context.Tasks
                .Include(t => t.Priority)
                .Include(t => t.Complexity)
                .Select(t => new
                {
                    t.TaskId,
                    t.Title,
                    t.EstimatedEffortHours,

                    Priority = t.Priority.PriorityName,
                    PriorityMultiplier = t.Priority.Multiplier ?? 1,

                    Complexity = t.Complexity.ComplexityName,
                    ComplexityMultiplier = t.Complexity.Multiplier ?? 1,

                    Weight = t.EstimatedEffortHours *
                             (t.Priority.Multiplier ?? 1) *
                             (t.Complexity.Multiplier ?? 1)
                })
                .ToListAsync();

            return Ok(tasks);
        }

        [HttpGet("workload")]
        public async Task<IActionResult> GetWorkload(DateOnly? startDate, DateOnly? endDate)
        {
            var userRole = User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value;
            var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;

            var query = _context.Tasks
                .Include(t => t.Priority)
                .Include(t => t.Complexity)
                .Include(t => t.AssignedUser)
                .AsQueryable();

            // Role filtering
            if (userRole == "Member" && userIdClaim != null)
            {
                int userId = int.Parse(userIdClaim);
                query = query.Where(t => t.AssignedUserId == userId);
            }

            // Date overlap logic (VERY IMPORTANT FIX)
            if (startDate.HasValue && endDate.HasValue)
            {
                query = query.Where(t =>
                    t.StartDate <= endDate &&
                    t.DueDate >= startDate);
            }

            var workload = await query
                .GroupBy(t => new
                {
                    t.AssignedUserId,
                    t.AssignedUser.FullName
                })
                .Select(g => new
                {
                    UserId = g.Key.AssignedUserId,
                    UserName = g.Key.FullName,
                    TotalTasks = g.Count(),
                    TotalEffort = g.Sum(t => t.EstimatedEffortHours),
                    TotalWeight = g.Sum(t =>
                        t.EstimatedEffortHours *
                        (t.Priority.Multiplier ?? 1) *
                        (t.Complexity.Multiplier ?? 1)
                    )
                })
                .ToListAsync();

            var result = workload.Select(w => new
            {
                w.UserId,
                w.UserName,
                w.TotalTasks,
                w.TotalEffort,
                w.TotalWeight,
                Status =
                    w.TotalWeight <= 15 ? "Available" :
                    w.TotalWeight <= 25 ? "Moderate" :
                    "Overloaded"
            });

            return Ok(result);
        }

        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetTasksByUser(int userId)
        {
            var tasks = await _context.Tasks
                .Where(t => t.AssignedUserId == userId)
                .Include(t => t.Priority)
                .Include(t => t.Complexity)
                .Select(t => new
                {
                    t.TaskId,
                    t.Title,
                    t.EstimatedEffortHours,

                    Priority = t.Priority.PriorityName,
                    Complexity = t.Complexity.ComplexityName,

                    Weight = t.EstimatedEffortHours *
                             (t.Priority.Multiplier ?? 1) *
                             (t.Complexity.Multiplier ?? 1)
                })
                .ToListAsync();

            return Ok(tasks);
        }

        [HttpPost("{taskId}/acknowledge/{userId}")]
        public async Task<IActionResult> AcknowledgeTask(int taskId, int userId)
        {
            var existing = await _context.TaskAcknowledgements
                .FirstOrDefaultAsync(a => a.TaskId == taskId && a.UserId == userId);

            if (existing != null)
                return BadRequest("Task already acknowledged");

            var acknowledgement = new TaskAcknowledgement
            {
                TaskId = taskId,
                UserId = userId,
                AcknowledgedAt = DateTime.UtcNow
            };

            _context.TaskAcknowledgements.Add(acknowledgement);

            // ADD THIS - STATUS HISTORY (In Progress)
            var inProgressStatus = _context.TaskStatuses
                .FirstOrDefault(s => s.StatusName == "In Progress");

            if (inProgressStatus != null)
            {
                _context.TaskStatusHistories.Add(new TaskStatusHistory
                {
                    TaskId = taskId,
                    StatusId = inProgressStatus.StatusId,
                    ChangedByUserId = userId,
                    ChangedAt = DateTime.UtcNow
                });
            }

            await _context.SaveChangesAsync();

            return Ok(acknowledgement);
        }

        [HttpGet("workload/this-week")]
        public async Task<IActionResult> GetThisWeekWorkload()
        {
            var today = DateOnly.FromDateTime(DateTime.Today);

            var start = today.AddDays(-(int)today.DayOfWeek);
            var end = start.AddDays(6);

            return await GetWorkload(start, end);
        }

        [HttpPost]
        public IActionResult CreateTask(CreateTaskDto dto)
        {
            var task = new TaskModel
            {
                Title = dto.Title,
                Description = dto.Description,
                AssignedUserId = dto.AssignedUserId,
                CreatedByUserId = dto.CreatedByUserId,
                PriorityId = dto.PriorityId,
                ComplexityId = dto.ComplexityId,
                EstimatedEffortHours = dto.EstimatedEffortHours,
                StartDate = DateOnly.FromDateTime(dto.StartDate),
                DueDate = DateOnly.FromDateTime(dto.DueDate),
                StatusId = dto.StatusId,
                CreatedAt = DateTime.Now
            };

            _context.Tasks.Add(task);
            _context.SaveChanges();

            // ADD THIS - STATUS HISTORY (Task Created)
            _context.TaskStatusHistories.Add(new TaskStatusHistory
            {
                TaskId = task.TaskId,
                StatusId = task.StatusId,// usually "New"
                ChangedByUserId = (int)task.CreatedByUserId,
                ChangedAt = DateTime.UtcNow
            });

            _context.SaveChanges();

            return Ok(task);
        }

        // GET: api/tasks/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetTaskById(int id)
        {
            var task = await _context.Tasks
                .Include(t => t.Priority)
                .Include(t => t.Complexity)
                .Include(t => t.AssignedUser)
                .Include(t => t.Status)
                .Where(t => t.TaskId == id)
                .Select(t => new
                {
                    taskId = t.TaskId,
                    title = t.Title,
                    description = t.Description,

                    assignedUserId = t.AssignedUserId,
                    priorityId = t.PriorityId,
                    complexityId = t.ComplexityId,
                    statusId = t.StatusId,

                    effortHours = t.EstimatedEffortHours,

                    priority = t.Priority.PriorityName,
                    complexity = t.Complexity.ComplexityName,
                    status = t.Status.StatusName,

                    startDate = t.StartDate,
                    dueDate = t.DueDate,
                    userName = t.AssignedUser.FullName,



                    weight = t.EstimatedEffortHours *
                             (t.Priority.Multiplier ?? 1) *
                             (t.Complexity.Multiplier ?? 1),

                    weightBreakdown = new
                    {
                        effort = t.EstimatedEffortHours,
                        priorityMultiplier = t.Priority.Multiplier ?? 1,
                        complexityMultiplier = t.Complexity.Multiplier ?? 1,
                        totalWeight =
                            t.EstimatedEffortHours *
                            (t.Priority.Multiplier ?? 1) *
                            (t.Complexity.Multiplier ?? 1)
                    }
                })
                .FirstOrDefaultAsync();

            if (task == null)
                return NotFound();

            return Ok(task);
        }

        // GET: api/tasks/1/status-history
        [HttpGet("{id}/status-history")]
        public IActionResult GetStatusHistory(int id)
        {
            var history = _context.TaskStatusHistories
                .Where(h => h.TaskId == id)
                .Select(h => new
                {
                    status = h.Status.StatusName,
                    changedBy = h.ChangedByUser.FullName,
                    changedAt = h.ChangedAt
                })
                .ToList();

            return Ok(history);
        }

        [HttpPut("{id}")]
        public IActionResult UpdateTask(int id, UpdateTaskDto dto)
        {
            var task = _context.Tasks.Find(id);
            if (task == null)
                return NotFound();

            task.Title = dto.Title;
            task.Description = dto.Description;
            task.AssignedUserId = dto.AssignedUserId;
            task.PriorityId = dto.PriorityId;
            task.ComplexityId = dto.ComplexityId;
            task.EstimatedEffortHours = dto.EstimatedEffortHours;
            task.StartDate = DateOnly.FromDateTime(dto.StartDate);
            task.DueDate = DateOnly.FromDateTime(dto.DueDate);
            task.StatusId = dto.StatusId;

            _context.SaveChanges();

            // ADD THIS - STATUS HISTORY (Updated)
            _context.TaskStatusHistories.Add(new TaskStatusHistory
            {
                TaskId = task.TaskId,
                StatusId = task.StatusId,
                ChangedByUserId = dto.UpdatedByUserId,
                ChangedAt = DateTime.UtcNow
            });

            _context.SaveChanges();

            return Ok(task);
        }

        [HttpGet("{taskId}/is-acknowledged/{userId}")]
        public IActionResult IsAcknowledged(int taskId, int userId)
        {
            var exists = _context.TaskAcknowledgements
                .Any(a => a.TaskId == taskId && a.UserId == userId);

            return Ok(exists);
        }

        [HttpGet("{taskId}/changes")]
        public IActionResult GetTaskChanges(int taskId)
        {
            var changes = _context.ChangeRequests
                .Where(c => c.TaskId == taskId)
                .Select(c => new
                {
                    c.ChangeType,
                    c.OldValue,
                    c.NewValue,
                    c.Status,
                    RequestedBy = _context.Users
                        .Where(u => u.UserId == c.RequestedByUserId)
                        .Select(u => u.FullName)
                        .FirstOrDefault(),
                    c.ApprovedAt
                })
                .ToList();

            return Ok(changes);
        }

        [HttpGet("status-distribution")]
        public IActionResult GetTaskStatusDistribution()
        {
            var data = _context.Tasks
                .Include(t => t.Status)
                .GroupBy(t => t.Status.StatusName)
                .Select(g => new
                {
                    name = g.Key,
                    value = g.Count()
                })
                .ToList();

            return Ok(data);
        }

    }
}