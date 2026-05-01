import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import "./MemberDetails.css";
import { useNavigate } from "react-router-dom";

function MemberDetails() {
  const { memberId } = useParams();
  const [tasks, setTasks] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>({});
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/tasks/user/" + memberId).then(res => {
      setTasks(res.data);

      let totalEffort = 0;
      let totalWeight = 0;

      res.data.forEach((t: any) => {
        totalEffort += t.estimatedEffortHours;
        totalWeight += t.weight;
      });

      setSummary({
        totalTasks: res.data.length,
        totalEffort,
        totalWeight
      });
    });
  }, [memberId]);

  return (
    <div>
      <h1 className="page-title">Member Details</h1>

      <div className="member-summary">
        <div className="summary-box">
          <h3>Total Tasks</h3>
          <p>{summary.totalTasks}</p>
        </div>

        <div className="summary-box">
          <h3>Total Effort</h3>
          <p>{summary.totalEffort}</p>
        </div>

        <div className="summary-box">
          <h3>Total Weight</h3>
          <p>{summary.totalWeight}</p>
        </div>
      </div>

      <div className="card">
        <h2>Tasks</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Effort</th>
              <th>Priority</th>
              <th>Complexity</th>
              <th>Weight</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.taskId} onClick={() => navigate("/tasks/" + t.taskId)}>
                <td>{t.title}</td>
                <td>{t.estimatedEffortHours}</td>
                <td>{t.priority}</td>
                <td>{t.complexity}</td>
                <td>{t.weight}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MemberDetails;