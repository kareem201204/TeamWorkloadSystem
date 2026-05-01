using System;
using System.Collections.Generic;

namespace WorkloadSystem.Models;

public partial class ChangeRequest
{
        public int ChangeRequestId { get; set; }
        public int TaskId { get; set; }
        public int RequestedByUserId { get; set; }

        public string ChangeType { get; set; }

        public string? OldValue { get; set; }   // nullable
        public string NewValue { get; set; }

        public string Status { get; set; }

        public int? ApprovedByUserId { get; set; }   // nullable
        public DateTime? ApprovedAt { get; set; }    // nullable
        public DateTime? CreatedAt { get; set; }     // nullable
    public DateTime? RequestedAt { get; set; }

    public virtual User? ApprovedByUser { get; set; }

    public virtual User RequestedByUser { get; set; } = null!;

    public virtual Task Task { get; set; } = null!;
}
