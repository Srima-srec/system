import React, { useState, useEffect } from "react";
import axios from "axios";

const subjectsList = ["Mathematics", "Science", "English", "Social Studies"];

export default function MarksEntry({ onStudentSelect }) {
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [marks, setMarks] = useState(subjectsList.map(subject => ({ subject, maxMark: 100, obtainedMark: 0 })));
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/students").then(res => setStudents(res.data));
  }, []);

  const handleStudentChange = e => {
    setSelectedStudentId(e.target.value);
    onStudentSelect(students.find(s => s._id === e.target.value));
  };

  const handleMarkChange = (index, value) => {
    const newMarks = [...marks];
    newMarks[index].obtainedMark = Number(value);
    setMarks(newMarks);
  };

  const handleSaveMarks = async () => {
    if (!selectedStudentId) {
      setMessage("Select a student first.");
      return;
    }
    try {
      await axios.post(`http://localhost:5000/api/marks/${selectedStudentId}`, { marks });
      setMessage("Marks saved successfully.");
    } catch {
      setMessage("Error saving marks.");
    }
  };

  return (
    <div>
      <h2>Enter Marks</h2>
      <select onChange={handleStudentChange} value={selectedStudentId}>
        <option value="">Select Student</option>
        {students.map(s => (
          <option key={s._id} value={s._id}>{`${s.name} - Roll ${s.rollNumber}`}</option>
        ))}
      </select>
      {marks.map((mark, idx) => (
        <div key={mark.subject}>
          <label>{mark.subject} (Max {mark.maxMark}): </label>
          <input type="number" value={mark.obtainedMark} min="0" max={mark.maxMark} onChange={e => handleMarkChange(idx, e.target.value)} />
        </div>
      ))}
      <button onClick={handleSaveMarks}>Save Marks</button>
      {message && <p>{message}</p>}
    </div>
  );
}
