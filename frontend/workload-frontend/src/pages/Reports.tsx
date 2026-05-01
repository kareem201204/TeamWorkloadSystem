import { useEffect, useState } from "react";
import api from "../api/api";
import "./Reports.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Reports() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    api.get("/tasks/workload").then(res => {
      setData(res.data);
    });
  }, []);

  return (
    <div>
      <h1 className="page-title">Reports</h1>
      <p className="page-subtitle">Team workload analysis</p>

      <div className="card">
        <h2>Workload Summary</h2>

        <div className="card">
  <h2>Workload Chart</h2>
  <Bar
    data={{
      labels: data.map((u) => u.userName),
      datasets: [
        {
          label: "Total Weight",
          data: data.map((u) => u.totalWeight),
        },
      ],
    }}
  />
</div>

        <table className="table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Total Tasks</th>
              <th>Total Effort</th>
              <th>Total Weight</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {data.map((u) => (
              <tr key={u.userId}>
                <td>{u.userName}</td>
                <td>{u.totalTasks}</td>
                <td>{u.totalEffort}</td>
                <td>{u.totalWeight}</td>
                <td
                  className={
                    u.status === "Available"
                      ? "status-available"
                      : u.status === "Moderate"
                      ? "status-moderate"
                      : "status-overloaded"
                  }
                >
                  {u.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>Overloaded Members</h2>

        {data
          .filter((u) => u.status === "Overloaded")
          .map((u) => (
            <div className="overload-card" key={u.userId}>
              <h3>{u.userName}</h3>
              <p>Total Weight: {u.totalWeight}</p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Reports;