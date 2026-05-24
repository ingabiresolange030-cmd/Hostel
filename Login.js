import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // HANDLE LOGIN
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/login",
        form,
        {
          withCredentials: true,
        }
      );

      setMessage(res.data.message);

      // SUCCESS LOGIN
      if (res.data.success) {

        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        navigate("/dashboard");
      }

    } catch (err) {

      console.log(err);

      if (err.response) {
        setMessage(err.response.data.message);
      } else {
        setMessage("Server not responding");
      }
    }
  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        {/* HEADER */}
        <div style={styles.header}>

          <h1 style={styles.title}>
          HOSTEL SYSTEM
          </h1>

          <p style={styles.subtitle}>
            Hostel Management System 
          </p>

        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>

          <h2 style={styles.loginTitle}>
            LOGIN
          </h2>

          {/* USERNAME */}
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            value={form.username}
            onChange={handleChange}
            required
            style={styles.input}
          />

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
            style={styles.input}
          />

          {/* BUTTON */}
          <button
            type="submit"
            style={styles.button}
          >
            Login
          </button>

          {/* MESSAGE */}
          {
            message && (
              <p style={styles.message}>
                {message}
              </p>
            )
          }

          {/* REGISTER */}
          <p style={styles.text}>

            No account?

            <Link
              to="/admin"
              style={styles.link}
            >
              Create Account
            </Link>

          </p>

        </form>

      </div>

    </div>
  );
}

// INTERNAL CSS
const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(to right, #74ebd5, #ACB6E5)",
  },

  card: {
    width: "400px",
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
  },

  header: {
    textAlign: "center",
    marginBottom: "30px",
  },

  title: {
    margin: "0",
    color: "#1e3a8a",
    fontSize: "32px",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#666",
    fontSize: "14px",
    marginTop: "8px",
  },

  loginTitle: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#333",
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "18px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  },

  button: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  message: {
    textAlign: "center",
    marginTop: "15px",
    color: "red",
    fontWeight: "bold",
  },

  text: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "14px",
  },

  link: {
    marginLeft: "5px",
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Login;