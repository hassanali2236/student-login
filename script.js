document.getElementById("studentForm")
.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value;

    const age =
        document.getElementById("age").value;

    const department =
        document.getElementById("department").value;

    const response = await fetch(
        "http://localhost:3000/add-student",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                age: age,
                department: department
            })
        }
    );

    const result = await response.json();

    document.getElementById("message").innerText =
        result.message;

});
async function getStudents() {

    const response = await fetch(
        "http://localhost:3000/students"
    );

    const students = await response.json();

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((student) => {

        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.username}</td>
                <td>${student.age}</td>
                <td>${student.department}</td>
            </tr>
        `;

    });
}

getStudents();