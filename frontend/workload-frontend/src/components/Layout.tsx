import Navbar from "./Navbar";
import "./Layout.css";
import { Link } from "react-router-dom";

function Layout({ children }: any) {
  const role = localStorage.getItem("role");
  return (
    <div className="app-layout">
      <div className="sidebar">
        <h2>Menu</h2>
        <a href="/dashboard">Dashboard</a>
        <a href="/requests">Requests</a>
          {role === "TeamLeader" && (
            <li><Link to="/tasks/create">Create Task</Link></li>
          )}

          {role === "TeamLeader" && (
            <li><Link to="/users/create">Create User</Link></li>
          )}
        </div>

      <div className="main">
        <Navbar />
        <div className="content">{children}</div>
      </div>
    </div>
  );
}

export default Layout;