import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));

      setUser({
        id: payload.id,
        message: "Welcome Back 👋"
      });
    } catch (err) {
      localStorage.removeItem("token");
      navigate("/login");
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Dashboard 🔐</h2>

        {user && (
          <>
            <p>{user.message}</p>
            <p>User ID: {user.id}</p>
          </>
        )}

        <button onClick={logout} style={{ background: "red" }}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;