import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Admin() {

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // REGISTER ADMIN
  const handleRegister = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/admin",
        formData
      );

      setMessage(res.data.message);

      if (res.data.success) {
        setFormData({
          username: "",
          password: "",
        });
      }

    } catch (error) {

      if (error.response) {
        setMessage(error.response.data.message);
      } else {
        setMessage("Server not responding");
      }
    }
  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h2 style={styles.title}>
          Create Admin Account
        </h2>

        <form onSubmit={handleRegister} style={styles.form}>

          {/* USERNAME */}
          <input
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
            style={styles.input}
          />

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={styles.input}
          />

          {/* BUTTON */}
          <button type="submit" style={styles.button}>
            Create Account
          </button>

        </form>

        {/* MESSAGE */}
        {message && (
          <p style={styles.message}>
            {message}
          </p>
        )}

        {/* LOGIN LINK */}
        <p style={styles.linkText}>
          Have an account?{" "}
          <Link to="/" style={styles.link}>
            Login here
          </Link>
        </p>

      </div>

    </div>
  );
}

/* ============ INTERNAL CSS ============ */
const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #cfd9df, #e2ebf0)",
  },

  card: {
    width: "360px",
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
    textAlign: "center",
  },

  title: {
    marginBottom: "20px",
    fontSize: "22px",
    fontWeight: "bold",
  },

  form: {
    display: "flex",
    flexDirection: "column",
  },

  input: {
    marginBottom: "15px",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
  },

  button: {
    padding: "12px",
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
  },

  message: {
    marginTop: "15px",
    fontSize: "14px",
    color: "green",
  },

  linkText: {
    fontSize: "14px",
    marginTop: "15px",
  },

  link: {
    color: "#000",
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default Admin;