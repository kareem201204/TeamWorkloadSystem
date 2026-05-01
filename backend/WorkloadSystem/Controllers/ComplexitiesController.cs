using Microsoft.AspNetCore.Mvc;
using WorkloadSystem.Models;

[ApiController]
[Route("api/[controller]")]
public class ComplexitiesController : ControllerBase
{
    private readonly AppDbContext _context;

    public ComplexitiesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetComplexities()
    {
        return Ok(_context.ComplexityLevels.ToList());
    }
}