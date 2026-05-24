import React, { useEffect, useState } from "react";
import axios from "axios";

function Student() {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    student_name: "",
    email: "",
    phone: "",
    gender: "",
    address: "",
    room_id: "",
  });

  // LOAD DATA
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/students");
      setStudents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/students",
        formData
      );

      alert(res.data.message);

      setFormData({
        student_name: "",
        email: "",
        phone: "",
        gender: "",
        address: "",
        room_id: "",
      });

      fetchStudents();

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert(err.response?.data?.message || "Error adding student");
    }
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.title}>Student System</h2>

      {/* FORM */}
      <div style={styles.card}>
        <h3>Add Student</h3>

        <form onSubmit={handleSubmit} style={styles.form}>

          <input name="student_name" placeholder="Name"
            value={formData.student_name}
            onChange={handleChange}
            style={styles.input}
          />

          <input name="email" placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
          />

          <input name="phone" placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            style={styles.input}
          />

          <input name="gender" placeholder="Gender"
            value={formData.gender}
            onChange={handleChange}
            style={styles.input}
          />

          <input name="address" placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            style={styles.input}
          />

          <input name="room_id" placeholder="Room ID"
            value={formData.room_id}
            onChange={handleChange}
            style={styles.input}
          />

          <button style={styles.button}>
            Add Student
          </button>

        </form>
      </div>

      {/* TABLE */}
      <div style={styles.tableCard}>

        <h3>Students List</h3>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>Address</th>
              <th>Room</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.student_name}</td>
                <td>{s.email}</td>
                <td>{s.phone}</td>
                <td>{s.gender}</td>
                <td>{s.address}</td>
                <td>{s.room_id}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

/* SIMPLE STYLE */
const styles = {
  container: { padding: "20px" },
  title: { textAlign: "center" },

  card: {
    background: "#fff",
    padding: "20px",
    margin: "10px auto",
    width: "80%",
    borderRadius: "10px"
  },

  form: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px"
  },

  input: {
    padding: "10px",
    border: "1px solid #ccc"
  },

  button: {
    gridColumn: "span 2",
    padding: "10px",
    background: "black",
    color: "white"
  },

  tableCard: {
    background: "#fff",
    padding: "20px",
    margin: "10px auto",
    width: "90%"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  }
};

export default Student;