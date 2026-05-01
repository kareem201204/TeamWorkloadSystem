import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import "./CreateTask.css";

function EditTask() {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const updatedByUserId = localStorage.getItem("userId");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedUserId, setAssignedUserId] = useState("");
  const [priorityId, setPriorityId] = useState("");
  const [complexityId, setComplexityId] = useState("");
  const [estimatedEffortHours, setEstimatedEffortHours] = useState("");
  const [startDate, setStartDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [statusId, setStatusId] = useState("");

  const [users, setUsers] = useState<any[]>([]);
  const [priorities, setPriorities] = useState<any[]>([]);
  const [complexities, setComplexities] = useState<any[]>([]);
  const [statuses, setStatuses] = useState<any[]>([]);

  useEffect(() => {
    // Load task details
    api.get("/tasks/" + taskId).then((res) => {
      const t = res.data;

      setTitle(t.title);
      setDescription(t.description);
      setAssignedUserId(String(t.assignedUserId));
      setPriorityId(String(t.priorityId));
      setComplexityId(String(t.complexityId));
      setEstimatedEffortHours(String(t.effortHours));
      setStartDate(t.startDate?.split("T")[0]);
      setDueDate(t.dueDate?.split("T")[0]);
      setStatusId(String(t.statusId));
    });

    // Load dropdown data
    api.get("/Users").then((res) => setUsers(res.data));
    api.get("/Priorities").then((res) => setPriorities(res.data));
    api.get("/Complexities").then((res) => setComplexities(res.data));
    api.get("/TaskStatus").then((res) => setStatuses(res.data));
  }, [taskId]);

  const handleUpdate = async () => {
    try {
      console.log("Sending update:", {
      title,
      description,
      assignedUserId: Number(assignedUserId),
      priorityId: Number(priorityId),
      complexityId: Number(complexityId),
      estimatedEffortHours: Number(estimatedEffortHours),
      startDate,
      dueDate,
      statusId: Number(statusId),
      updatedByUserId: Number(updatedByUserId)
    });
      await api.put("/Tasks/" + taskId, {
        title,
        description,
        assignedUserId: Number(assignedUserId),
        priorityId: Number(priorityId),
        complexityId: Number(complexityId),
        estimatedEffortHours: Number(estimatedEffortHours),
        startDate,
        dueDate,
        statusId: Number(statusId),
        updatedByUserId: Number(updatedByUserId)
      });

      alert("Task Updated Successfully");
navigate("/tasks/" + taskId, { replace: true });
    } catch (error) {
      console.error(error);
      alert("Failed to update task");
    }
  };

  return (
    <div className="create-task-page">
      <div className="create-task-card">
        <h2>Edit Task</h2>

        <label>Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Assign To</label>
        <select
          value={assignedUserId}
          onChange={(e) => setAssignedUserId(e.target.value)}
        >
          {users.map((u) => (
            <option key={u.userId} value={u.userId}>
              {u.fullName}
            </option>
          ))}
        </select>

        <label>Priority</label>
        <select
          value={priorityId}
          onChange={(e) => setPriorityId(e.target.value)}
        >
          {priorities.map((p) => (
            <option key={p.priorityId} value={p.priorityId}>
              {p.priorityName}
            </option>
          ))}
        </select>

        <label>Complexity</label>
        <select
          value={complexityId}
          onChange={(e) => setComplexityId(e.target.value)}
        >
          {complexities.map((c) => (
            <option key={c.complexityId} value={c.complexityId}>
              {c.complexityName}
            </option>
          ))}
        </select>

        <label>Status</label>
        <select
          value={statusId}
          onChange={(e) => setStatusId(e.target.value)}
        >
          {statuses.map((s) => (
            <option key={s.statusId} value={s.statusId}>
              {s.statusName}
            </option>
          ))}
        </select>

        <label>Estimated Effort</label>
        <input
          type="number"
          value={estimatedEffortHours}
          onChange={(e) => setEstimatedEffortHours(e.target.value)}
        />

        <label>Start Date</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button className="create-btn" onClick={handleUpdate}>
          Update Task
        </button>
      </div>
    </div>
  );
}

export default EditTask;