import React, { useEffect, useState } from "react";
import axios from "axios";

function Payment() {
  const [payments, setPayments] = useState([]);

  const [formData, setFormData] = useState({
    student_id: "",
    amount: "",
    payment_status: "Pending",
    payment_date: "",
  });

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    const res = await axios.get("http://localhost:5000/payments");
    setPayments(res.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/payments", formData);

    setFormData({
      student_id: "",
      amount: "",
      payment_status: "Pending",
      payment_date: "",
    });

    fetchPayments();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Payment Management</h2>

      {/* FORM */}
      <div style={styles.card}>
        <h3 style={styles.subTitle}>Add Payment</h3>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="student_id"
            placeholder="Student ID"
            value={formData.student_id}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            style={styles.input}
          />

          <select
            name="payment_status"
            value={formData.payment_status}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
            <option value="Failed">Failed</option>
          </select>

          <input
            type="date"
            name="payment_date"
            value={formData.payment_date}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Add Payment
          </button>
        </form>
      </div>

      {/* TABLE */}
      <div style={styles.tableCard}>
        <h3 style={styles.subTitle}>Payment List</h3>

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
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "10px",
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "13px",
  },

  button: {
    gridColumn: "span 2",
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
    minWidth: "500px",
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

export default Payment;