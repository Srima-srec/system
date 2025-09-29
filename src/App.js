import React, { useState } from "react";
import "./App.css";

const defaultSubjects = ["Mathematics", "Science", "English", "Social Studies"];

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // Simple hardcoded check (replace with API call for real app)
    if (username === "teacher" && password === "teacher123") {
      onLogin();
    } else {
      setError("Invalid credentials. Try again.");
    }
  }

  return (
    <div className="login-container">
      <h2>Teacher Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      {error && <p style={{color: 'red'}}>{error}</p>}
    </div>
  );
}

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [newStudent, setNewStudent] = useState({
    name: "",
    rollNo: "",
    dob: "",
    class: "",
    section: "",
    parent: "",
    phone: "",
    email: ""
  });
  const [selectedRoll, setSelectedRoll] = useState("");
  const [marksEntryRoll, setMarksEntryRoll] = useState("");
  const [marksEntry, setMarksEntry] = useState(
    Object.fromEntries(defaultSubjects.map(s => [s, ""]))
  );

  function handleRegInput(e) {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  }

  function registerStudent(e) {
    e.preventDefault();
    if (!newStudent.rollNo) return;
    setStudents([...students, newStudent]);
    setNewStudent({ name: "", rollNo: "", dob: "", class: "", section: "", parent: "", phone: "", email: "" });
  }

  function handleMarksEntryChange(e) {
    setMarksEntry({ ...marksEntry, [e.target.name]: e.target.value });
  }

  function saveMarks(e) {
    e.preventDefault();
    if (!marksEntryRoll) return;
    setMarks({ ...marks, [marksEntryRoll]: { ...marksEntry } });
    setMarksEntry(Object.fromEntries(defaultSubjects.map(s => [s, ""])));
    setMarksEntryRoll("");
  }

  const selectedStudent = students.find(s => s.rollNo === selectedRoll);
  const selectedMarks = marks[selectedRoll];
  const markRows = selectedMarks ? defaultSubjects.map(sub => ({
    subject: sub,
    maxMarks: 100,
    obtainedMarks: selectedMarks[sub] || 0,
    grade: grade(selectedMarks[sub])
  })) : [];

  function grade(m) {
    m = Number(m);
    if (m >= 90) return "A+";
    if (m >= 80) return "A";
    if (m >= 70) return "B+";
    if (m >= 60) return "B";
    if (m) return "C";
    return "-";
  }

  function totalObtained() {
    if (!selectedMarks) return 0;
    return defaultSubjects.reduce((sum, sub) => sum + Number(selectedMarks[sub] || 0), 0);
  }

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="container">
      <h1>Student Result Management System</h1>
      <div className="button-group" style={{marginBottom:24}}>
        <button onClick={() => setTab("registration")}>Student Registration</button>
        <button onClick={() => setTab("marks")}>Marks Entry</button>
        <button onClick={() => setTab("list")}>Student List</button>
        <button onClick={() => setTab("report")}>Report View</button>
        <button onClick={() => setLoggedIn(false)} style={{float:'right'}}>Logout</button>
      </div>
      {tab === "registration" && (
        <form onSubmit={registerStudent} style={{maxWidth:600,margin:'auto'}}>
          <h2>Register Student</h2>
          <div style={{display:"flex",gap:16,marginBottom:8}}>
            <input name="name" placeholder="Student Name" value={newStudent.name} onChange={handleRegInput} required />
            <input name="rollNo" placeholder="Roll Number" value={newStudent.rollNo} onChange={handleRegInput} required />
          </div>
          <div style={{display:"flex",gap:16,marginBottom:8}}>
            <input name="dob" type="date" value={newStudent.dob} onChange={handleRegInput} required />
            <select name="class" value={newStudent.class} onChange={handleRegInput} required>
              <option value="">Select Class</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
            <select name="section" value={newStudent.section} onChange={handleRegInput} required>
              <option value="">Select Section</option>
              <option value="A">A</option>
              <option value="B">B</option>
            </select>
          </div>
          <div style={{display:"flex",gap:16,marginBottom:8}}>
            <input name="parent" placeholder="Parent Name" value={newStudent.parent} onChange={handleRegInput} />
            <input name="phone" placeholder="Phone Number" value={newStudent.phone} onChange={handleRegInput} />
          </div>
          <div style={{display:"flex",gap:16,marginBottom:8}}>
            <input name="email" placeholder="Email" value={newStudent.email} onChange={handleRegInput} />
            <button type="submit" style={{background:"#AD8B65",color:"#111",padding:"8px 28px",border:"none",borderRadius:"6px"}}>Register</button>
          </div>
        </form>
      )}
      {tab === "marks" && (
        <form onSubmit={saveMarks} style={{maxWidth:600,margin:'auto'}}>
          <h2>Enter Marks</h2>
          <select value={marksEntryRoll} onChange={e => setMarksEntryRoll(e.target.value)} required>
            <option value="">Select Student</option>
            {students.map(s => <option key={s.rollNo} value={s.rollNo}>{s.name} ({s.rollNo})</option>)}
          </select>
          {defaultSubjects.map(sub => (
            <div key={sub} style={{marginTop:8}}>
              {sub} (Max 100): <input name={sub} type="number" value={marksEntry[sub]} onChange={handleMarksEntryChange} min="0" max="100" />
            </div>
          ))}
          <button type="submit" style={{marginTop:10,background:"#AD8B65",color:"#111",border:"none",borderRadius:"6px",padding:"8px 28px"}}>Save Marks</button>
        </form>
      )}
      {tab === "list" && (
        <div style={{maxWidth:700, margin:'auto'}}>
          <h2>Students</h2>
          <table>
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
                <tr key={s.rollNo}>
                  <td>{s.name}</td>
                  <td>{s.rollNo}</td>
                  <td>{s.class}</td>
                  <td>{s.section}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab === "report" && (
        <div style={{maxWidth:700,margin:'auto'}}>
          <h2>Report View</h2>
          <select value={selectedRoll} onChange={e => setSelectedRoll(e.target.value)}>
            <option value="">Select a student</option>
            {students.map(s => <option key={s.rollNo} value={s.rollNo}>{s.name} ({s.rollNo})</option>)}
          </select>
          {selectedStudent && selectedMarks ? (
            <div style={{marginTop:24}}>
              <h3>{selectedStudent.name} ({selectedStudent.rollNo})</h3>
              <p>Class: {selectedStudent.class} | Section: {selectedStudent.section} | Parent: {selectedStudent.parent}</p>
              <table>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Max Marks</th>
                    <th>Obtained Marks</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {markRows.map((row,i) => (
                    <tr key={i}>
                      <td>{row.subject}</td>
                      <td>{row.maxMarks}</td>
                      <td>{row.obtainedMarks}</td>
                      <td>{row.grade}</td>
                    </tr>
                  ))}
                  <tr style={{ fontWeight: "bold" }}>
                    <td>Total</td>
                    <td>{100 * defaultSubjects.length}</td>
                    <td>{totalObtained()}</td>
                    <td>{((totalObtained() / (100 * defaultSubjects.length))*100).toFixed(2)}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{marginTop:24,color:'#888'}}>Please select a student.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
