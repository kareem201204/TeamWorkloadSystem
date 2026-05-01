using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WorkloadSystem.Models
{
    public class TaskStatusHistory
    {
        [Key]
        public int Id { get; set; }

        public int TaskId { get; set; }
        public int StatusId { get; set; }
        public int ChangedByUserId { get; set; }

        public DateTime ChangedAt { get; set; }

        public Task Task { get; set; }
        public TaskStatus Status { get; set; }
        public User ChangedByUser { get; set; }
    }
}