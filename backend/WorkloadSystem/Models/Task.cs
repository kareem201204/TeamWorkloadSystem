using System;
using System.Collections.Generic;

namespace WorkloadSystem.Models;

public partial class Task
{
    public int TaskId { get; set; }

    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    public int? AssignedUserId { get; set; }

    public int? CreatedByUserId { get; set; }

    public int PriorityId { get; set; }

    public int ComplexityId { get; set; }

    public int EstimatedEffortHours { get; set; }

    public DateOnly? StartDate { get; set; }

    public DateOnly? DueDate { get; set; }

    public int StatusId { get; set; }

    public DateTime? CreatedAt { get; set; }

    public virtual User? AssignedUser { get; set; }

    public virtual ICollection<ChangeRequest> ChangeRequests { get; set; } = new List<ChangeRequest>();

    public virtual ComplexityLevel Complexity { get; set; } = null!;

    public virtual User? CreatedByUser { get; set; }

    public virtual PriorityLevel Priority { get; set; } = null!;

    public virtual TaskStatus Status { get; set; } = null!;

    public virtual ICollection<TaskAcknowledgement> TaskAcknowledgements { get; set; } = new List<TaskAcknowledgement>();
}
