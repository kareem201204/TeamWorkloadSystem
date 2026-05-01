using Microsoft.AspNetCore.Mvc;
using WorkloadSystem.Models;

[ApiController]
[Route("api/[controller]")]
public class PrioritiesController : ControllerBase
{
    private readonly AppDbContext _context;

    public PrioritiesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetPriorities()
    {
        return Ok(_context.PriorityLevels.ToList());
    }
}