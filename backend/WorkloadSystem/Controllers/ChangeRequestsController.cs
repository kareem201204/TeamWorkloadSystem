using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using WorkloadSystem.DTOs;
using WorkloadSystem.Models;

namespace WorkloadSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ChangeRequestsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ChangeRequestsController(AppDbContext context)
        {
            _context = context;
        }

        // CREATE change request
        [HttpPost]
        public IActionResult Create(CreateChangeRequestDto dto)
        {
            try
            {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

                var request = new ChangeRequest
                {
                    TaskId = dto.TaskId,
                    ChangeType = dto.ChangeType,
                    OldValue = dto.OldValue,
                    NewValue = dto.NewValue,
                    RequestedByUserId = userId,
                    Status = "Pending",
                    CreatedAt = DateTime.UtcNow
                };

                _context.ChangeRequests.Add(request);
                _context.SaveChanges();

                return Ok(request);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetAllRequests()
        {
            var requests = await _context.ChangeRequests
                .Include(r => r.Task)
                .Include(r => r.RequestedByUser)
                .Select(r => new
                {
                    Id = r.ChangeRequestId, // 🔥 MUST ADD THIS
                    TaskTitle = r.Task.Title,
                    RequestedBy = r.RequestedByUser.FullName,
                    r.ChangeType,
                    r.NewValue,
                    r.Status
                })
                .ToListAsync();

            return Ok(requests);
        }

        [Authorize(Roles = "TeamLeader")]

        [HttpPut("{id}/status")]
        public IActionResult UpdateStatus(int id, string status)
        {
            try
            {
                var request = _context.ChangeRequests.FirstOrDefault(r => r.ChangeRequestId == id);
                if (request == null)
                    return NotFound();

                request.Status = status;

                if (status == "Approved")
                {
                    var approverIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
                    if (approverIdClaim == null)
                        return BadRequest("User ID not found");

                    var approverId = int.Parse(approverIdClaim.Value);

                    var task = _context.Tasks.FirstOrDefault(t => t.TaskId == request.TaskId);
                    if (task == null)
                        return NotFound("Task not found");

                    if (request.ChangeType == "DueDate")
                    {
                        var newDate = DateTime.Parse(request.NewValue).Date;
                        task.DueDate = DateOnly.FromDateTime(newDate);
                    }
                    else if (request.ChangeType == "Reassign")
                    {
                        task.AssignedUserId = int.Parse(request.NewValue);
                    }

                    request.ApprovedAt = DateTime.UtcNow;

                    // STATUS HISTORY
                    var approvedStatus = _context.TaskStatuses
                        .FirstOrDefault(s => s.StatusName == "Updated");

                    if (approvedStatus != null)
                    {
                        _context.TaskStatusHistories.Add(new TaskStatusHistory
                        {
                            TaskId = task.TaskId,
                            StatusId = approvedStatus.StatusId,
                            ChangedByUserId = approverId,
                            ChangedAt = DateTime.UtcNow
                        });
                    }
                }

                _context.SaveChanges();

                return Ok(request);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}