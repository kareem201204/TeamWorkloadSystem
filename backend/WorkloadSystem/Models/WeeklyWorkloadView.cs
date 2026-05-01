using System;
using System.Collections.Generic;

namespace WorkloadSystem.Models;

public partial class WeeklyWorkloadView
{
    public int UserId { get; set; }

    public string FullName { get; set; } = null!;

    public decimal? WeeklyWorkload { get; set; }
}
