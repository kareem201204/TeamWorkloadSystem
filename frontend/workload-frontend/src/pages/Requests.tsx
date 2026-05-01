import { useEffect, useState } from "react";
import api from "../api/api";
import "./Request.css";

function Requests() {
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = () => {
    api.get("/ChangeRequests").then(res => {
      setRequests(res.data);
    });
  };
  
  const role = localStorage.getItem("role");

  const updateStatus = (id: number, status: string) => {
    api.put(`/ChangeRequests/${id}/status?status=${status}`)
      .then(() => loadRequests());
  };

  return (
    <div>
      <h1 className="page-title">Requests</h1>
      <p className="page-subtitle">Manage change requests</p>

      <div className="requests-container">
        {requests.map((r) => (
          <div className="request-card" key={r.id}>
            <div className="request-info">
              <h3>{r.taskTitle}</h3>
              <p><b>Type:</b> {r.changeType}</p>
              <p><b>New Value:</b> {r.newValue}</p>
              <p><b>Requested By:</b> {r.requestedBy}</p>
            </div>

            <div className="request-actions">
              <span className={
                r.status === "Pending"
                  ? "status-pending"
                  : r.status === "Approved"
                  ? "status-approved"
                  : "status-rejected"
              }>
                {r.status}
              </span>

              {r.status === "Pending" && role === "TeamLeader" && (
                <div>
                  <button
                    className="approve-btn"
                    onClick={() => updateStatus(r.id, "Approved")}
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => updateStatus(r.id, "Rejected")}
                  >
                    Reject
                  </button>
                </div>
              )}
                          </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Requests;