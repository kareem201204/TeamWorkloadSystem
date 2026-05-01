import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import { getUserRole } from "../utils/auth";
import "./TaskDetails.css";
//import { FaClock, FaUser, FaFlag, FaWeight } from "react-icons/fa";

function TaskDetails() {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState<any>(null);
  const [changes, setChanges] = useState<any[]>([]);
  const [statusHistory, setStatusHistory] = useState<any[]>([]);

  const requestChange = () => {
  navigate("/requests/create/" + taskId);
    };
  const userId = localStorage.getItem("userId");
  const role = getUserRole();

  const [isAcknowledged, setIsAcknowledged] = useState(false);

    useEffect(() => {
      api.get(`/Tasks/${taskId}/changes`)
        .then(res => setChanges(res.data));
    }, [taskId]);
  useEffect(() => {
    if (taskId) {
      api.get("/tasks/" + taskId).then(res => setTask(res.data));
      api.get("/tasks/" + taskId + "/changes").then(res => setChanges(res.data));
      api.get("/tasks/" + taskId + "/status-history").then(res => setStatusHistory(res.data));
      const userId = localStorage.getItem("userId");

    api.get(`/tasks/${taskId}/is-acknowledged/${userId}`)
     .then(res => setIsAcknowledged(res.data));
    }
  }, [taskId]);

  const acknowledgeTask = async () => {
  const userId = localStorage.getItem("userId");

  try {
    await api.post(`/tasks/${taskId}/acknowledge/${userId}`);

    alert("Task acknowledged");

  
    setIsAcknowledged(true);

  } catch (err) {
    console.error(err);
    alert("You already acknowledged this task");
    setIsAcknowledged(true);
  }
};

  if (!task) {
    return <p>Loading...</p>;
  }

  return (
  <div className="task-page">

  <div className="task-header">
    <div>
     <div className="breadcrumb">
      Dashboard / Member Details / Task Details
    </div>
      <h2>{task.title}</h2>
      <p className="description">{task.description}</p>
    </div>

      <button className="btn-back" onClick={() => navigate(-1)}>
      ← Back
    </button>

    <div className={`status-badge status-${task.status?.toLowerCase().replace(" ", "")}`}>
      {task.status}
    </div>
  </div>

  {/* THIS IS IMPORTANT */}
  <div className="task-content">
    
    <div className="card">
      <h3>Task Information</h3>
      <div className="task-grid">
        <p><b>Assigned:</b> {task.userName}</p>
        <p><b>Priority:</b> {task.priority}</p>
        <p><b>Complexity:</b> {task.complexity}</p>
        <p><b>Effort:</b> {task.effortHours} h</p>
        <p><b>Start:</b> {task.startDate}</p>
        <p><b>Due:</b> {task.dueDate}</p>
        <p><b>Weight:</b> {task.weight}</p>
      </div>
    </div>

    <div className="card">
      <h3>Weight Calculation</h3>
      <p>Effort: {task.weightBreakdown?.effort}</p>
      <p>Priority Multiplier: {task.weightBreakdown?.priorityMultiplier}</p>
      <p>Complexity Multiplier: {task.weightBreakdown?.complexityMultiplier}</p>
      <p className="weight-result">
        Weight = {task.weightBreakdown?.effort} × {task.weightBreakdown?.priorityMultiplier} × {task.weightBreakdown?.complexityMultiplier}
        = {task.weightBreakdown?.totalWeight}
      </p>

      {role === "Member" && (
      <div className="actions">
        {isAcknowledged ? (
          <span className="acknowledged-label">✔ Acknowledged</span>
        ) : (
          <button className="btn-ack" onClick={acknowledgeTask}>
            ✔ Acknowledge
          </button>
        )}

        <button className="btn-change" onClick={requestChange}>
          ✎ Request Change
        </button>
      </div>
    )}
      {role !== "Member" && (
        <button
          className="btn"
          onClick={() => navigate("/tasks/edit/" + task.taskId)}
        >
          Edit Task
        </button>
      )}
    </div>

  </div>

  <div className="card">
    <h3>Change History</h3>
<table>
  <thead>
    <tr>
      <th>Type</th>
      <th>Old</th>
      <th>New</th>
      <th>Status</th>
      <th>By</th>
      <th>Date</th>
    </tr>
  </thead>
  <tbody>
    {changes.map((c, i) => (
      <tr key={i}>
        <td>{c.changeType}</td>
        <td>{c.oldValue}</td>
        <td>{c.newValue}</td>
        <td>{c.status}</td>
        <td>{c.requestedBy}</td>
        <td>{new Date(c.approvedAt).toLocaleDateString()}</td>
      </tr>
    ))}
  </tbody>
</table>
    </div>

    <div className="card">
      <h3>Status History</h3>
      <table>
        <thead>
          <tr>
            <th>Status</th>
            <th>Changed By</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {statusHistory.map((s, index) => (
            <tr key={index}>
              <td>{s.status}</td>
              <td>{s.changedBy}</td>
              <td>{new Date(s.changedAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
} 
export default TaskDetails;