using System;
using System.Collections.Generic;

namespace WorkloadSystem.Models;

public partial class User
{
    public int UserId { get; set; }

    public string FullName { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public int RoleId { get; set; }

    public int? TeamId { get; set; }

    public bool? IsActive { get; set; }

    public DateTime? CreatedAt { get; set; }

    public virtual ICollection<ChangeRequest> ChangeRequestApprovedByUsers { get; set; } = new List<ChangeRequest>();

    public virtual ICollection<ChangeRequest> ChangeRequestRequestedByUsers { get; set; } = new List<ChangeRequest>();

    public virtual Role Role { get; set; } = null!;

    public virtual ICollection<TaskAcknowledgement> TaskAcknowledgements { get; set; } = new List<TaskAcknowledgement>();

    public virtual ICollection<Task> TaskAssignedUsers { get; set; } = new List<Task>();

    public virtual ICollection<Task> TaskCreatedByUsers { get; set; } = new List<Task>();

    public virtual Team? Team { get; set; }
}
