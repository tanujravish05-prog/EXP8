import { useState } from "react";

export default function Register() {
  const [data, setData] = useState({ role: "user" });

  const register = async () => {
    await fetch("http://localhost:8000/api/register", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(data)
    });

    alert("Registered");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>

        <input placeholder="Name"
          onChange={e => setData({...data, name: e.target.value})}
        />

        <input placeholder="Email"
          onChange={e => setData({...data, email: e.target.value})}
        />

        <input type="password" placeholder="Password"
          onChange={e => setData({...data, password: e.target.value})}
        />

        <select onChange={e => setData({...data, role: e.target.value})}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={register}>Register</button>
      </div>
    </div>
  );
}