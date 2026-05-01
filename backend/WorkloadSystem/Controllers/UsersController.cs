using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WorkloadSystem.DTOs;
using WorkloadSystem.Models;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly AppDbContext _context;

    public UsersController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetUsers()
    {
        var members = _context.Users
        .Where(u => u.Role.RoleName == "Member")
        .ToList();

        return Ok(members);
    }

    [HttpPost]
    public IActionResult CreateUser(CreateUserDto dto)
    {
        var user = new User
        {
            FullName = dto.FullName,
            Email = dto.Email,
            PasswordHash = dto.Password,
            RoleId = dto.RoleId,
            TeamId = dto.TeamId
        };

        _context.Users.Add(user);
        _context.SaveChanges();
       
        return Ok(user);
    }
}