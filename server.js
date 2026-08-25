const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "220306",
    database: "student_db",
    port: 3306
});

db.connect((err) => {

    if (err) {
        console.log("Database connection failed");
        console.log(err);
    } else {
        console.log("MySQL Connected Successfully");
    }

});

app.post("/add-student", (req, res) => {

    const { username, age, department } = req.body;

    const sql = `
        INSERT INTO student
        (username, age, department)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [username, age, department],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Data insert failed"
                });
            }

            res.json({
                message: "Student data stored successfully"
            });

        }
    );

});

app.listen(3000, () => {

    console.log(
        "Server running at http://localhost:3000"
    );

});