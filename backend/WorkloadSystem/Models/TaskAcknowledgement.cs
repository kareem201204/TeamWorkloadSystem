using System;
using System.Collections.Generic;

namespace WorkloadSystem.Models;

public partial class TaskAcknowledgement
{
    public int AcknowledgementId { get; set; }

    public int TaskId { get; set; }

    public int UserId { get; set; }

    public DateTime? AcknowledgedAt { get; set; }

    public virtual Task Task { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}
