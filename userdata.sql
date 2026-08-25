CREATE DATABASE student_db;
USE student_db;
CREATE TABLE student (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50),
    age INT,
    department VARCHAR(100)
);
SELECT * FROM student;
