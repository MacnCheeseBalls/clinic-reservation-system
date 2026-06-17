const path = require("path");
const express = require("express");
const db = require("./database");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

//table creation

db.run(`
    CREATE TABLE IF NOT EXISTS patients (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER,
        gender TEXT,
        phone TEXT
    )
`, (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log("Patients table ready");
    }
});

db.run(`
    CREATE TABLE IF NOT EXISTS doctors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        specialization TEXT,
        phone TEXT
    )
`, (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log("Doctors table ready");
    }
});

db.run(`
    CREATE TABLE IF NOT EXISTS appointments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        patient_id INTEGER NOT NULL,
        doctor_id INTEGER NOT NULL,
        appointment_date TEXT NOT NULL,
        complaint TEXT,
        status TEXT DEFAULT 'Pending'
    )
`, (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log("Appointments table ready");
    }
});


//patients CRUD

app.post("/patients", (req, res) => {
    const { name, age, gender, phone } = req.body;

    db.run(
        `INSERT INTO patients (name, age, gender, phone)
         VALUES (?, ?, ?, ?)`,
        [name, age, gender, phone],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Patient created",
                id: this.lastID
            });
        }
    );
});

app.get("/patients", (req, res) => {
    db.all(
        "SELECT * FROM patients",
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json(rows);
        }
    );
});

app.put("/patients/:id", (req, res) => {
    const { id } = req.params;
    const { name, age, gender, phone } = req.body;

    db.run(
        `UPDATE patients
         SET name = ?, age = ?, gender = ?, phone = ?
         WHERE id = ?`,
        [name, age, gender, phone, id],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Patient updated"
            });
        }
    );
});

app.delete("/patients/:id", (req, res) => {
    const { id } = req.params;

    db.run(
        "DELETE FROM patients WHERE id = ?",
        [id],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Patient deleted"
            });
        }
    );
});

//doctors CRUD

app.post("/doctors", (req, res) => {
    const { name, specialization, phone } = req.body;

    db.run(
        `INSERT INTO doctors (name, specialization, phone)
         VALUES (?, ?, ?)`,
        [name, specialization, phone],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Doctor created",
                id: this.lastID
            });
        }
    );
});

app.get("/doctors", (req, res) => {
    db.all(
        "SELECT * FROM doctors",
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json(rows);
        }
    );
});

app.put("/doctors/:id", (req, res) => {
    const { id } = req.params;
    const { name, specialization, phone } = req.body;

    db.run(
        `UPDATE doctors
         SET name = ?, specialization = ?, phone = ?
         WHERE id = ?`,
        [name, specialization, phone, id],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Doctor updated"
            });
        }
    );
});

app.delete("/doctors/:id", (req, res) => {
    const { id } = req.params;

    db.run(
        "DELETE FROM doctors WHERE id = ?",
        [id],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Doctor deleted"
            });
        }
    );
});

//appointments CRUD

app.post("/appointments", (req, res) => {
    const {
        patient_id,
        doctor_id,
        appointment_date,
        complaint,
        status
    } = req.body;

    db.run(
        `INSERT INTO appointments
        (patient_id, doctor_id, appointment_date, complaint, status)
        VALUES (?, ?, ?, ?, ?)`,
        [patient_id, doctor_id, appointment_date, complaint, status],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Appointment created",
                id: this.lastID
            });
        }
    );
});

app.get("/appointments", (req, res) => {
    db.all(
        `
        SELECT
            appointments.id,
            appointments.patient_id,
            appointments.doctor_id,
            patients.name AS patient_name,
            doctors.name AS doctor_name,
            appointments.appointment_date,
            appointments.complaint,
            appointments.status
        FROM appointments
        JOIN patients
            ON appointments.patient_id = patients.id
        JOIN doctors
            ON appointments.doctor_id = doctors.id
        `,
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json(rows);
        }
    );
});

app.put("/appointments/:id", (req, res) => {
    const { id } = req.params;

    const {
        patient_id,
        doctor_id,
        appointment_date,
        complaint,
        status
    } = req.body;

    db.run(
        `UPDATE appointments
         SET patient_id = ?,
             doctor_id = ?,
             appointment_date = ?,
             complaint = ?,
             status = ?
         WHERE id = ?`,
        [
            patient_id,
            doctor_id,
            appointment_date,
            complaint,
            status,
            id
        ],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Appointment updated"
            });
        }
    );
});

app.delete("/appointments/:id", (req, res) => {
    const { id } = req.params;

    db.run(
        "DELETE FROM appointments WHERE id = ?",
        [id],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Appointment deleted"
            });
        }
    );
});

/* app.get("/", (req, res) => {
    res.send("Clinic Reservation System API");
}); */

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});