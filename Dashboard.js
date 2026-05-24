import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    rooms: 0,
    payments: 0,
    complaints: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/dashboard");
      setStats(res.data);
    } catch (error) {
      console.log("Dashboard error:", error);
    }
  };

  return (
    <div style={styles.wrapper}>

      {/* MAIN CONTENT */}
      <div style={styles.main}>

        <h1 style={styles.title}>Dashboard Overview</h1>

        <p style={styles.subtitle}>
          Hostel Management System Statistics
        </p>

        {/* STATS */}
        <div style={styles.stats}>

          <div style={styles.statCard}>
            <h2>{stats.students}</h2>
            <p>Students</p>
          </div>

          <div style={styles.statCard}>
            <h2>{stats.rooms}</h2>
            <p>Rooms</p>
          </div>

          <div style={styles.statCard}>
            <h2>{stats.payments}</h2>
            <p>Payments</p>
          </div>

          <div style={styles.statCard}>
            <h2>{stats.complaints}</h2>
            <p>Complaints</p>
          </div>

        </div>

        {/* QUICK CARDS */}
        <div style={styles.cards}>

          <div style={styles.card}>🎓 Students</div>
          <div style={styles.card}>🏠 Rooms</div>
          <div style={styles.card}>💳 Payments</div>
          <div style={styles.card}>📢 Complaints</div>

        </div>

      </div>
    </div>
  );
}

/* ================= STYLE ================= */
const styles = {

  wrapper: {
    minHeight: "100vh",
    fontFamily: "Arial",
    background: "linear-gradient(to right, #dbeafe, #eff6ff)",
    display: "flex",
    justifyContent: "center",
  },

  main: {
    width: "100%",
    maxWidth: "1100px",
    padding: "40px 20px",
  },

  title: {
    textAlign: "center",
    fontSize: "36px",
    color: "#1e3a8a",
    marginBottom: "10px",
  },

  subtitle: {
    textAlign: "center",
    color: "gray",
    marginBottom: "30px",
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "15px",
    marginBottom: "30px",
  },

  statCard: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "18px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    cursor: "pointer",
  },
};

export default Dashboard;