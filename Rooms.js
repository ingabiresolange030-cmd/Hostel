import React, { useEffect, useState } from "react";
import axios from "axios";

function Room() {

  const [rooms, setRooms] = useState([]);

  const [formData, setFormData] = useState({
    room_number: "",
    room_type: "",
    capacity: "",
    status: "",
  });

  // LOAD ROOMS
  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await axios.get("http://localhost:5000/rooms");
      setRooms(res.data);
    } catch (err) {
      console.log("GET ROOMS ERROR:", err.message);
    }
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // CREATE ROOM
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/rooms",
        formData
      );

      alert(res.data.message || "Room created");

      setFormData({
        room_number: "",
        room_type: "",
        capacity: "",
        status: "",
      });

      fetchRooms();

    } catch (err) {
      console.log("POST ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Error creating room");
    }
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.title}>Room Management</h2>

      {/* FORM */}
      <div style={styles.card}>

        <form onSubmit={handleSubmit} style={styles.form}>

          <input
            name="room_number"
            placeholder="Room Number"
            value={formData.room_number}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="room_type"
            placeholder="Room Type"
            value={formData.room_type}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="capacity"
            placeholder="Capacity"
            value={formData.capacity}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="status"
            placeholder="Status"
            value={formData.status}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Add Room
          </button>

        </form>

      </div>

      {/* TABLE */}
      <div style={styles.tableCard}>

        <table style={styles.table}>

          <thead>
            <tr>
              <th>ID</th>
              <th>Room Number</th>
              <th>Type</th>
              <th>Capacity</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {rooms.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.room_number}</td>
                <td>{r.room_type}</td>
                <td>{r.capacity}</td>
                <td>{r.status}</td>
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

  title: {
    textAlign: "center",
    marginBottom: "15px"
  },

  card: {
    background: "#fff",
    padding: "15px",
    width: "70%",
    margin: "auto",
    borderRadius: "8px"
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
    color: "white",
    border: "none"
  },

  tableCard: {
    marginTop: "20px",
    background: "#fff",
    padding: "15px",
    width: "90%",
    marginLeft: "auto",
    marginRight: "auto"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  }
};

export default Room;