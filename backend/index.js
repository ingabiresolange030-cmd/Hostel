const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const session = require("express-session");

const app = express();


// ======================
// MIDDLEWARE
// ======================

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(bodyParser.json());
app.use(express.json());

// SESSION
app.use(
  session({
    secret: "hostel_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);


// ======================
// DATABASE CONNECTION
// ======================

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "hostel_db",
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed");
    console.log(err);
  } else {
    console.log("Database connected");
  }
});


// ======================
// CREATE STUDENT
// ======================
app.post("/students", (req, res) => {

  const {
    student_name,
    email,
    phone,
    gender,
    address,
    room_id,
  } = req.body;

  if (!student_name || !email) {
    return res.status(400).json({
      message: "Name and email required"
    });
  }

  const sql = `
    INSERT INTO students
    (student_name, email, phone, gender, address, room_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql,
    [student_name, email, phone, gender, address, room_id],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json({
          message: err.sqlMessage || "Database error"
        });
      }

      res.json({
        message: "Student added successfully",
        success: true,
        result
      });
    }
  );
});

// ======================
// GET ALL
// ======================
app.get("/students", (req, res) => {

  db.query("SELECT * FROM students", (err, result) => {

    if (err) {
      return res.status(500).json({ message: "DB error" });
    }

    res.json(result);
  });
});


// ======================
// ADMIN REGISTER
// ======================

app.post("/admin", (req, res) => {

  const { username, password } = req.body;

  const sql = "INSERT INTO admin (username, password) VALUES (?, ?)";

  db.query(sql, [username, password], (err, result) => {

    if (err) {
      console.log("MYSQL ERROR:", err); // 👈 IMPORTANT
      return res.status(500).json({
        success: false,
        message: err.sqlMessage || "Database error"
      });
    }

    res.json({
      success: true,
      message: "Admin created successfully"
    });
  });
});

// ======================
// LOGIN
// ======================

app.post("/login", (req, res) => {

  const { username, password } = req.body;

  const sql =
    "SELECT * FROM admin WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, result) => {

    if (err) {

      console.log(err);

      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    if (result.length > 0) {

      req.session.user = result[0];

      res.json({
        success: true,
        message: "Login successful",
        user: result[0],
      });

    } else {

      res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    }
  });
});


// ======================
// CHECK SESSION
// ======================

app.get("/session", (req, res) => {

  if (req.session.user) {

    res.json({
      valid: true,
      user: req.session.user,
    });

  } else {

    res.json({
      valid: false,
    });
  }
});


// ======================
// LOGOUT
// ======================

app.get("/logout", (req, res) => {

  req.session.destroy((err) => {

    if (err) {
      return res.json({
        success: false,
        message: "Logout failed",
      });
    }

    res.json({
      success: true,
      message: "Logout successful",
    });
  });
});


// ======================
// SERVER
// ======================

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
// ======================
// CREATE ROOM
// ======================
app.post("/rooms", (req, res) => {

  const { room_number, room_type, capacity, status } = req.body;

  if (!room_number || !room_type) {
    return res.status(400).json({
      message: "Room number and type required"
    });
  }

  const sql = `
    INSERT INTO rooms
    (room_number, room_type, capacity, status)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql,
    [room_number, room_type, capacity, status],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json({
          message: err.sqlMessage || "Database error"
        });
      }

      res.json({
        success: true,
        message: "Room created successfully",
        result
      });
    }
  );
});


// ======================
// GET ALL ROOMS
// ======================
app.get("/rooms", (req, res) => {

  const sql = "SELECT * FROM rooms";

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json({
        message: "Database error"
      });
    }

    res.json(result);
  });
});


// ======================
// GET SINGLE ROOM
// ======================
app.get("/rooms/:id", (req, res) => {

  const sql = "SELECT * FROM rooms WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {

    if (err) {
      return res.status(500).json({ message: "DB error" });
    }

    res.json(result);
  });
});


// ======================
// UPDATE ROOM
// ======================
app.put("/rooms/:id", (req, res) => {

  const { room_number, room_type, capacity, status } = req.body;

  const sql = `
    UPDATE rooms
    SET room_number=?, room_type=?, capacity=?, status=?
    WHERE id=?
  `;

  db.query(
    sql,
    [room_number, room_type, capacity, status, req.params.id],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: "Update failed"
        });
      }

      res.json({
        success: true,
        message: "Room updated successfully"
      });
    }
  );
});


// ======================
// DELETE ROOM
// ======================
app.delete("/rooms/:id", (req, res) => {

  const sql = "DELETE FROM rooms WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {

    if (err) {
      return res.status(500).json({
        message: "Delete failed"
      });
    }

    res.json({
      success: true,
      message: "Room deleted successfully"
    });
  });
});


/* ================= ROOMS ================= */

// CREATE



/* ================= PAYMENTS ================= */

// CREATE

// ======================
// CREATE PAYMENT
// ======================
app.post("/payments", (req, res) => {

  const { student_id, amount, payment_status, payment_date } = req.body;

  const sql = `
    INSERT INTO payments (student_id, amount, payment_status, payment_date)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql,
    [student_id, amount, payment_status, payment_date],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Payment created",
        result
      });
    }
  );
});


// ======================
// READ ALL PAYMENTS
// ======================
app.get("/payments", (req, res) => {

  db.query("SELECT * FROM payments", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });

});


// ======================
// UPDATE PAYMENT
// ======================
app.put("/payments/:id", (req, res) => {

  const id = req.params.id;
  const { student_id, amount, payment_status, payment_date } = req.body;

  const sql = `
    UPDATE payments
    SET student_id=?, amount=?, payment_status=?, payment_date=?
    WHERE id=?
  `;

  db.query(sql,
    [student_id, amount, payment_status, payment_date, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Payment updated"
      });
    }
  );
});


// ======================
// DELETE PAYMENT
// ======================
app.delete("/payments/:id", (req, res) => {

  const id = req.params.id;

  db.query("DELETE FROM payments WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      success: true,
      message: "Payment deleted"
    });
  });

});

// ======================
// CREATE COMPLAINT
// ======================
app.post("/complaints", (req, res) => {

  const { student_id, message, status, created_at } = req.body;

  const sql = `
    INSERT INTO complaints (student_id, message, status, created_at)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql,
    [student_id, message, status, created_at],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Complaint created",
        result
      });
    }
  );
});


// ======================
// READ ALL COMPLAINTS
// ======================
app.get("/complaints", (req, res) => {

  const sql = "SELECT * FROM complaints";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});


// ======================
// READ ONE COMPLAINT
// ======================
app.get("/complaints/:id", (req, res) => {

  const sql = "SELECT * FROM complaints WHERE id=?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});


// ======================
// UPDATE COMPLAINT
// ======================
app.put("/complaints/:id", (req, res) => {

  const { student_id, message, status, created_at } = req.body;

  const sql = `
    UPDATE complaints
    SET student_id=?, message=?, status=?, created_at=?
    WHERE id=?
  `;

  db.query(sql,
    [student_id, message, status, created_at, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Complaint updated"
      });
    }
  );
});


// ======================
// DELETE COMPLAINT
// ======================
app.delete("/complaints/:id", (req, res) => {

  const sql = "DELETE FROM complaints WHERE id=?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      success: true,
      message: "Complaint deleted"
    });
  });
});
app.get("/report", (req, res) => {
  const data = {};

  db.query("SELECT COUNT(*) AS totalStudents FROM students", (err, students) => {
    if (err) return res.status(500).json(err);

    db.query("SELECT COUNT(*) AS totalRooms FROM rooms", (err, rooms) => {
      if (err) return res.status(500).json(err);

      db.query("SELECT COUNT(*) AS totalPayments FROM payments", (err, payments) => {
        if (err) return res.status(500).json(err);

        db.query("SELECT COUNT(*) AS totalComplaints FROM complaints", (err, complaints) => {
          if (err) return res.status(500).json(err);

          res.json({
            students: students[0].totalStudents,
            rooms: rooms[0].totalRooms,
            payments: payments[0].totalPayments,
            complaints: complaints[0].totalComplaints,
          });
        });
      });
    });
  });
});
/* ================= SERVER ================= */

app.get("/dashboard", (req, res) => {

  const data = {};

  // COUNT STUDENTS
  db.query("SELECT COUNT(*) AS totalStudents FROM students", (err, students) => {
    if (err) return res.status(500).json(err);

    // COUNT ROOMS
    db.query("SELECT COUNT(*) AS totalRooms FROM rooms", (err, rooms) => {
      if (err) return res.status(500).json(err);

      // COUNT PAYMENTS
      db.query("SELECT COUNT(*) AS totalPayments FROM payments", (err, payments) => {
        if (err) return res.status(500).json(err);

        // COUNT COMPLAINTS
        db.query("SELECT COUNT(*) AS totalComplaints FROM complaints", (err, complaints) => {
          if (err) return res.status(500).json(err);

          res.json({
            students: students[0].totalStudents,
            rooms: rooms[0].totalRooms,
            payments: payments[0].totalPayments,
            complaints: complaints[0].totalComplaints
          });
        });
      });
    });
  });

});