import React, { useEffect, useState } from "react";
import axios from "axios";
function Report() {
  const [students, setStudents] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [payments, setPayments] = useState([]);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const studentsRes = await axios.get("http://localhost:5000/students");
    const roomsRes = await axios.get("http://localhost:5000/rooms");
    const paymentsRes = await axios.get("http://localhost:5000/payments");
    const complaintsRes = await axios.get("http://localhost:5000/complaints");

    setStudents(studentsRes.data);
    setRooms(roomsRes.data);
    setPayments(paymentsRes.data);
    setComplaints(complaintsRes.data);
  };

  return (
    <div>
   

      <div style={styles.container}>
        <h1 style={styles.title}>HOSTEL DASHBOARD REPORT</h1>

        {/* CARDS */}
        <div style={styles.cards}>
          <div style={styles.card}>
            <h3>Students</h3>
            <p>{students.length}</p>
          </div>

          <div style={styles.card}>
            <h3>Rooms</h3>
            <p>{rooms.length}</p>
          </div>

          <div style={styles.card}>
            <h3>Payments</h3>
            <p>{payments.length}</p>
          </div>

          <div style={styles.card}>
            <h3>Complaints</h3>
            <p>{complaints.length}</p>
          </div>
        </div>

        {/* TABLE */}
        <div style={styles.tableCard}>
          <h2 style={styles.subTitle}>Payment Report</h2>

          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.head}>
                  <th>ID</th>
                  <th>Student ID</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} style={styles.row}>
                    <td>{p.id}</td>
                    <td>{p.student_id}</td>
                    <td>{p.amount}</td>
                    <td>{p.payment_status}</td>
                    <td>{p.payment_date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "15px",
    background: "linear-gradient(to right, #e0eafc, #cfdef3)",
    minHeight: "100vh",
  },

  title: {
    textAlign: "center",
    fontSize: "24px",
    marginBottom: "20px",
    fontWeight: "bold",
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
    marginBottom: "20px",
  },

  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
    fontSize: "14px",
  },

  tableCard: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  },

  subTitle: {
    fontSize: "16px",
    marginBottom: "10px",
  },

  tableWrapper: {
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "600px",
  },

  head: {
    background: "#000",
    color: "#fff",
  },

  row: {
    textAlign: "center",
    borderBottom: "1px solid #ddd",
  },
};

export default Report;