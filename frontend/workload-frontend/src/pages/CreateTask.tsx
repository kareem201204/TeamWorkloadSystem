import { useEffect, useState } from "react";
import api from "../api/api";
import "./CreateTask.css";
import { useNavigate } from "react-router-dom";

function CreateTask() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedUserId, setAssignedUserId] = useState("");
  const [priorityId, setPriorityId] = useState("");
  const [complexityId, setComplexityId] = useState("");
  const [estimatedEffortHours, setEstimatedEffortHours] = useState("");
  const [startDate, setStartDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [users, setUsers] = useState<any[]>([]);
  const [priorities, setPriorities] = useState<any[]>([]);
  const [complexities, setComplexities] = useState<any[]>([]);

  useEffect(() => {
    api.get("/Users").then(res => setUsers(res.data));
    api.get("/Priorities").then(res => setPriorities(res.data));
    api.get("/Complexities").then(res => setComplexities(res.data));
  }, []);

  const handleSubmit = async () => {
    await api.post("/Tasks", {
      title,
      description,
      assignedUserId,
      createdByUserId: localStorage.getItem("userId"),
      priorityId,
      complexityId,
      estimatedEffortHours,
      startDate,
      dueDate,
      statusId: 1
    });

    alert("Task Created");
    navigate("/dashboard");
  };

  return (
    <div className="create-task-page">
      <div className="create-task-card">
        <h2>Create New Task</h2>

        <label>Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} />

        <label>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} />

        <label>Assign To</label>
        <select onChange={e => setAssignedUserId(e.target.value)}>
          <option>Select User</option>
          {users.map(u => (
            <option key={u.userId} value={u.userId}>
              {u.fullName}
            </option>
          ))}
        </select>

        <label>Priority</label>
        <select onChange={e => setPriorityId(e.target.value)}>
          <option>Select Priority</option>
          {priorities.map(p => (
            <option key={p.priorityId} value={p.priorityId}>
              {p.priorityName}
            </option>
          ))}
        </select>

        <label>Complexity</label>
        <select onChange={e => setComplexityId(e.target.value)}>
          <option>Select Complexity</option>
          {complexities.map(c => (
            <option key={c.complexityId} value={c.complexityId}>
              {c.complexityName}
            </option>
          ))}
        </select>

        <label>Estimated Effort (hours)</label>
        <input
          type="number"
          value={estimatedEffortHours}
          onChange={e => setEstimatedEffortHours(e.target.value)}
        />

        <label>Start Date</label>
        <input type="date" onChange={e => setStartDate(e.target.value)} />

        <label>Due Date</label>
        <input type="date" onChange={e => setDueDate(e.target.value)} />

        <button className="create-btn" onClick={handleSubmit}>
          Create Task
        </button>
      </div>
    </div>
  );
}

export default CreateTask;