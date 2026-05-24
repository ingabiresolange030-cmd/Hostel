import React, { useEffect, useState } from "react";
import axios from "axios";

function Complaint() {
  const [complaints, setComplaints] = useState([]);

  const [formData, setFormData] = useState({
    student_id: "",
    message: "",
    status: "Pending",
    created_at: "",
  });

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    const res = await axios.get("http://localhost:5000/complaints");
    setComplaints(res.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/complaints", formData);

    setFormData({
      student_id: "",
      message: "",
      status: "Pending",
      created_at: "",
    });

    fetchComplaints();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Complaint Management</h2>

      {/* FORM */}
      <div style={styles.card}>
        <h3 style={styles.subTitle}>Submit Complaint</h3>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="student_id"
            placeholder="Student ID"
            value={formData.student_id}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="message"
            placeholder="Complaint Message"
            value={formData.message}
            onChange={handleChange}
            style={styles.textarea}
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <input
            type="date"
            name="created_at"
            value={formData.created_at}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Submit Complaint
          </button>
        </form>
      </div>

      {/* TABLE */}
      <div style={styles.tableCard}>
        <h3 style={styles.subTitle}>Complaint List</h3>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.head}>
                <th>ID</th>
                <th>Student</th>
                <th>Message</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {complaints.map((c) => (
                <tr key={c.id} style={styles.row}>
                  <td>{c.id}</td>
                  <td>{c.student_id}</td>
                  <td>{c.message}</td>
                  <td>{c.status}</td>
                  <td>{c.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
    fontSize: "22px",
    marginBottom: "15px",
  },

  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    maxWidth: "600px",
    margin: "0 auto 15px auto",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  tableCard: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    maxWidth: "900px",
    margin: "0 auto",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  subTitle: {
    fontSize: "16px",
    marginBottom: "10px",
  },

  form: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "10px",
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "13px",
  },

  textarea: {
    padding: "10px",
    height: "80px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "13px",
    resize: "none",
  },

  button: {
    padding: "10px",
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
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

export default Complaint;