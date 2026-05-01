import "./Dashboard.css";
import { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
PieChart,
Pie,
Cell,
} from "recharts";

function Dashboard() {
const [workload, setWorkload] = useState<any[]>([]);
const [summary, setSummary] = useState<any>({ totalEffort: 0, totalWeight: 0 });

const navigate = useNavigate();
const role = localStorage.getItem("role");

useEffect(() => {
api.get("/tasks/workload").then((res) => {
setWorkload(res.data);

api.get("/tasks/status-distribution").then((res) => {
  setTaskStatusData(res.data);
});


  let totalEffort = 0;
  let totalWeight = 0;

  res.data.forEach((u: any) => {
    totalEffort += u.totalEffort;
    totalWeight += u.totalWeight;
  });

  setSummary({ totalEffort, totalWeight });
});

}, []);

// 📊 Bar chart data
const chartData = workload.map((u) => ({
name: u.userName,
weight: u.totalWeight,
}));

const [taskStatusData, setTaskStatusData] = useState<any[]>([]);

// ⚡ Insights
const overloaded = workload.filter((u) => u.status === "Overloaded").length;
const available = workload.filter((u) => u.status === "Available").length;

const statusColorMap: any = {
  "New": "#3b82f6",          // Blue
  "In Progress": "#f59e0b",  // Orange
  "Blocked": "#ef4444",      // Red
  "Done": "#10b981",         // Green
};

return ( <div> <h1 className="page-title">Dashboard</h1> <p className="page-subtitle">Team Workload Overview</p>

  {/* Summary */}
  <div className="summary-cards">
    <div className="summary-card">
      <h3>Total Team Effort</h3>
      <h2>{summary.totalEffort}</h2>
    </div>

    <div className="summary-card">
      <h3>Total Team Weight</h3>
      <h2>{summary.totalWeight}</h2>
    </div>
  </div>

  {/* 👑 Leader Only Section */}
  {role === "TeamLeader" && (
    <>
      {/* Insights */}
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          borderRadius: "10px",
          backgroundColor: "#111827",
          border: "1px solid #374151",
        }}
      >
        <h3>⚡ Insights</h3>
        <p>🔴 {overloaded} member(s) overloaded</p>
        <p>🟢 {available} member(s) available</p>
      </div>

      {/* Charts */}
      <h2 style={{ marginTop: "30px" }}>📊 Workload Visualization</h2>

      <div style={{ display: "flex", gap: "50px", alignItems: "center", flexWrap: "wrap" }}>
        {/* Bar Chart */}
        <div style={{ width: "500px", height: "300px" }}>
          <h3>Workload per Member</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="weight">
              {chartData.map((entry, index) => {
                const user = workload[index];

                let color = "#3b82f6"; // default

                if (user.status === "Overloaded") color = "#ef4444"; // red
                else if (user.status === "Moderate") color = "#f59e0b"; // yellow
                else if (user.status === "Available") color = "#10b981"; // green

                return <Cell key={index} fill={color} />;
              })}
            </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

       <div style={{ marginTop: "10px", display: "flex", gap: "15px" }}>
  
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "12px", height: "12px", backgroundColor: "#10b981" }}></div>
            <span>Available</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "12px", height: "12px", backgroundColor: "#f59e0b" }}></div>
            <span>Moderate</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "12px", height: "12px", backgroundColor: "#ef4444" }}></div>
            <span>Overloaded</span>
          </div>

      </div>

        {/* Pie Chart */}
        <div style={{ width: "300px", height: "300px" }}>
          <h3>Task Status</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={taskStatusData} dataKey="value" outerRadius={100} label>
                {taskStatusData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={statusColorMap[entry.name] || "#8884d8"}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

       <div style={{ marginTop: "10px" }}>
        {taskStatusData.map((item, index) => (
          <div key={index} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "5px" }}>
            
            <div
              style={{
                width: "12px",
                height: "12px",
                backgroundColor: statusColorMap[item.name] || "#8884d8",
                borderRadius: "2px",
              }}
            ></div>

            <span>{item.name} ({item.value})</span>

          </div>
        ))}
      </div>

      </div>
    </>
  )}

  {/* Members */}
  <h2 style={{ marginBottom: "15px", marginTop: "30px" }}>Team Members</h2>

  {workload.map((user) => (
    <div
      key={user.userId}
      className="member-card"
      onClick={() => navigate("/members/" + user.userId)}
    >
      <div>
        <h3>{user.userName}</h3>
        <p>Tasks: {user.totalTasks}</p>
        <p>Effort: {user.totalEffort}</p>
      </div>

      <div>
        <h3>{user.totalWeight}</h3>
        <p
          className={
            user.status === "Available"
              ? "status-available"
              : user.status === "Moderate"
              ? "status-moderate"
              : "status-overloaded"
          }
        >
          {user.status}
        </p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: Math.min(user.totalWeight * 2, 100) + "%" }}
          ></div>
        </div>
      </div>
    </div>
  ))}
</div>

);
}

export default Dashboard;
