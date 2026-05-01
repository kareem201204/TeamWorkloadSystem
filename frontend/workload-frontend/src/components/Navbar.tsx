import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");

  function logout() {
    localStorage.clear();
    navigate("/");
  }

  return (
    <div className="navbar">
      <div className="navbar-left">
        <h2>Workload System</h2>
      </div>

      <div className="navbar-right">
        <span className="welcome">Welcome, {userName}</span>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;