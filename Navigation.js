import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navigation() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/");
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>
        HOSTEL SYSTEM
      </div>

      <div style={styles.navLinks}>
        <Link style={styles.link} to="/login">
          Login
        </Link>

        <Link style={styles.link} to="/students">
          Students
        </Link>

        <Link style={styles.link} to="/rooms">
          Rooms
        </Link>

        <Link style={styles.link} to="/payments">
          Payments
        </Link>

        <Link style={styles.link} to="/complaints">
          Complaints
        </Link>

        <button style={styles.button} onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#222",
    padding: "15px 30px",
  },

  logo: {
    color: "white",
    fontSize: "22px",
    fontWeight: "bold",
  },

  navLinks: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
  },

  button: {
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Navigation;