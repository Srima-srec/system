import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ReportView({ student }) {
  const [report, setReport] = useState(null);

  useEffect(() => {
    if (!student) return;
    axios.get(`http://localhost:5000/api/marks/${student._id}`).then(res => {
      setReport(res.data);
    }).catch(() => setReport(null));
  }, [student]);

  if (!report) return <p>No report available for the selected student.</p>;

  return (
    <div>
      <h2>Report for {student.name} (Roll {student.rollNumber})</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Max Mark</th>
            <th>Obtained Mark</th>
            <th>Percentage</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {report.marks.map((m, idx) => (
            <tr key={idx}>
              <td>{m.subject}</td>
              <td>{m.maxMark}</td>
              <td>{m.obtainedMark}</td>
              <td>{m.percentage.toFixed(2)}%</td>
              <td>{m.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Summary</h3>
      <p>Total Marks: {report.totalMarks}</p>
      <p>Average Percentage: {report.average.toFixed(2)}%</p>
      <p>Overall Grade: {report.grade}</p>
    </div>
  );
}
