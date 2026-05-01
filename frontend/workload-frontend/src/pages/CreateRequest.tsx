import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

function CreateRequest() {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const [changeType, setChangeType] = useState("");
  const [newValue, setNewValue] = useState("");
  const [oldValue, setOldValue] = useState("");
  const [task, setTask] = useState<any>(null);

  useEffect(() => {
    api.get(`/Tasks/${taskId}`).then((res) => {
      setTask(res.data);
    });
  }, [taskId]);

  const handleSubmit = async () => {
    try {
      if (!changeType || !newValue) {
        alert("Please fill all fields");
        return;
      }

      let valueToSend = newValue;
      let oldVal = "";

      if (changeType === "DueDate") {
        const date = new Date(newValue);
        if (isNaN(date.getTime())) {
          alert("Invalid date");
          return;
        }
        valueToSend = date.toISOString();
        oldVal = task.dueDate;
      }

      if (changeType === "Effort") {
        oldVal = task.effortHours.toString();
      }

      if (changeType === "Priority") {
        oldVal = task.priorityId.toString();
      }

      if (changeType === "Reassign") {
        oldVal = task.assignedUserId.toString();
      }

      const userId = localStorage.getItem("userId");

      await api.post("/ChangeRequests", {
        taskId: parseInt(taskId!),
        requestedByUserId: parseInt(userId!),
        changeType: changeType,
        newValue: valueToSend,
        oldValue: oldVal
      });

      alert("Request submitted");
      navigate("/requests");
    } catch (err) {
      console.error(err);
      alert("Error submitting request");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Change Request</h2>

      <div>
        <label>Change Type:</label>
        <select onChange={(e) => setChangeType(e.target.value)}>
          <option value="">Select Change Type</option>
          <option value="Reassign">Reassign Task</option>
          <option value="DueDate">Change Due Date</option>
          <option value="Effort">Change Effort</option>
          <option value="Priority">Change Priority</option>
        </select>
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>New Value:</label>
        <input
          type={changeType === "DueDate" ? "date" : "text"}
          onChange={(e) => setNewValue(e.target.value)}
        />
      </div>

      <button
        onClick={handleSubmit}
        style={{
          marginTop: "15px",
          padding: "8px 15px",
          backgroundColor: "#22c55e",
          color: "white",
          border: "none",
          borderRadius: "6px"
        }}
      >
        Submit Request
      </button>
    </div>
  );
}

export default CreateRequest;