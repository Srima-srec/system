import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentList({ onStudentSelect }) {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/students").then(res => setStudents(res.data));
  }, []);

  return (
    <div>
      <h2>Students</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll Number</th>
            <th>Class</th>
            <th>Section</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id} onClick={() => onStudentSelect(s)} style={{ cursor: "pointer" }}>
              <td>{s.name}</td>
              <td>{s.rollNumber}</td>
              <td>{s.class}</td>
              <td>{s.section}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
