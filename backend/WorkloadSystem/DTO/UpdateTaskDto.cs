namespace WorkloadSystem.DTOs
{
    public class UpdateTaskDto
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public int AssignedUserId { get; set; }
        public int PriorityId { get; set; }
        public int ComplexityId { get; set; }
        public int EstimatedEffortHours { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime DueDate { get; set; }
        public int StatusId { get; set; }
        public int UpdatedByUserId { get; set; }
    }
}