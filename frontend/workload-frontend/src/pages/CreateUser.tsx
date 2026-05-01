
import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import "./CreateUser.css";

function CreateUser() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [roleId, setRoleId] = useState("");
  const [teamId, setTeamId] = useState("");

  const handleSubmit = async () => {
    try {
      await api.post("/Users", {
        fullName,
        email,
        password,
        roleId: parseInt(roleId),
        teamId: parseInt(teamId)
      });

      alert("User created successfully");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Error creating user");
    }
  };

  return (
    <div className="create-user-container">
      <div className="create-user-card">
        <h2>Create New User</h2>

        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select onChange={(e) => setRoleId(e.target.value)}>
          <option value="">Select Role</option>
          <option value="1">Admin</option>
          <option value="2">TeamLeader</option>
          <option value="3">Member</option>
        </select>

        <select onChange={(e) => setTeamId(e.target.value)}>
          <option value="">Select Team</option>
          <option value="1">Team A</option>
        </select>

        <button onClick={handleSubmit}>Create User</button>
      </div>
    </div>
  );
}

export default CreateUser;