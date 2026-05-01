using System;
using System.Collections.Generic;

namespace WorkloadSystem.Models;

public partial class ComplexityLevel
{
    public int ComplexityId { get; set; }

    public string? ComplexityName { get; set; }

    public decimal? Multiplier { get; set; }

    public virtual ICollection<Task> Tasks { get; set; } = new List<Task>();
}
