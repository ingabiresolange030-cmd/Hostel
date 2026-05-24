import React from "react";
import { Link, useNavigate, Outlet } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.wrapper}>

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.brand}>🏠 HOSTEL</h2>

        <Link style={styles.link} to="/dashboard">📊 Dashboard</Link>
        <Link style={styles.link} to="/student">🎓 Students</Link>
        <Link style={styles.link} to="/rooms">🏠 Rooms</Link>
        <Link style={styles.link} to="/payment">💳 Payments</Link>
        <Link style={styles.link} to="/complaint">📢 Complaints</Link>
        <Link style={styles.link} to="/report">📄 Reports</Link>

        <button onClick={logout} style={styles.logout}>
          🚪 Logout
        </button>
      </div>

      {/* PAGE CONTENT */}
      <div style={styles.main}>
        <Outlet />
      </div>

    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
  },

  sidebar: {
    width: "220px",
    background: "#1e3a8a",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  brand: {
    marginBottom: "20px",
    textAlign: "center",
  },

  link: {
    color: "white",
    textDecoration: "none",
    padding: "10px",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "6px",
  },

  logout: {
    marginTop: "20px",
    padding: "10px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  main: {
    flex: 1,
    padding: "20px",
    background: "#f4f6f9",
  },
};

export default Layout;