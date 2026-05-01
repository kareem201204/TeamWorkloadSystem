using System;
using System.Collections.Generic;

namespace WorkloadSystem.Models;

public partial class TaskWeightView
{
    public int TaskId { get; set; }

    public string Title { get; set; } = null!;

    public string FullName { get; set; } = null!;

    public int EstimatedEffortHours { get; set; }

    public decimal? PriorityMultiplier { get; set; }

    public decimal? ComplexityMultiplier { get; set; }

    public decimal? TaskWeight { get; set; }
}
