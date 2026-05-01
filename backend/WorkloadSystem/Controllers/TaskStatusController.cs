using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorkloadSystem.Models;

namespace WorkloadSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TaskStatusController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TaskStatusController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/TaskStatus
        [HttpGet]
        public async Task<IActionResult> GetStatuses()
        {
            var statuses = await _context.TaskStatuses
                .Select(s => new
                {
                    s.StatusId,
                    s.StatusName
                })
                .ToListAsync();

            return Ok(statuses);
        }
    }
}