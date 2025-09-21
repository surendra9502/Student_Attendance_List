import React, { useState } from "react";
import './StudentListPage.css'
function StudentListPage() {
    let initialList = [
        { id: 1, name: "surendra", status: false },
        { id: 2, name: "gopal", status: false },
        { id: 3, name: "govardhan", status: false },
        { id: 4, name: "ravi", status: false },
        { id: 5, name: "ajay", status: false },
    ];

    const [students, setStudents] = useState(initialList);

    const toggleStatus = (id) => {
        const updated = students.map(student =>
            student.id === id ? { ...student, status: !student.status } : student
        );
        setStudents(updated);
    };
      const handleSubmit = () => {
        alert("Attendance is successfully submitted ✅");
        console.log("Final Attendance:", students); 
    };
    return (
        <div className="studentlistpage">
            <h2>Student Attendance</h2>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>
                                <button onClick={() => toggleStatus(student.id)}>
                                    {student.status ? "Present" : "Absent"}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <h3><button onClick={handleSubmit}>Attance Submit</button></h3>
        </div>
    );
}

export default StudentListPage;
