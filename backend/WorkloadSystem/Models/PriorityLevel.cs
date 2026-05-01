using System;
using System.Collections.Generic;

namespace WorkloadSystem.Models;

public partial class PriorityLevel
{
    public int PriorityId { get; set; }

    public string? PriorityName { get; set; }

    public decimal? Multiplier { get; set; }

    public virtual ICollection<Task> Tasks { get; set; } = new List<Task>();
}
