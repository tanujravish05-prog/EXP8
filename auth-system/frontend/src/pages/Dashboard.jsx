import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return navigate("/");

    const fetchData = async () => {
      const url = role === "admin"
        ? "http://localhost:8000/api/admin"
        : "http://localhost:8000/api/profile";

      const res = await fetch(url, {
        headers: { authorization: token }
      });

      const result = await res.json();
      setData(result);
    };

    fetchData();
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard ({role})</h2>

        {role === "admin" ? (
          data.map(u => (
            <p key={u._id}>{u.email} - {u.role}</p>
          ))
        ) : (
          <>
            <p>Email: {data.email}</p>
            <p>Role: {data.role}</p>
          </>
        )}

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}