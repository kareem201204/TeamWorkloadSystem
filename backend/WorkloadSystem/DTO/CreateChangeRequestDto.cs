namespace WorkloadSystem.DTOs
{
    public class CreateChangeRequestDto
    {
        public int TaskId { get; set; }
        public int RequestedByUserId { get; set; }

        public string ChangeType { get; set; }
        public string NewValue { get; set; } 
        public string OldValue { get; set; }
    }
}