import React, { useState } from "react";
import axios from "axios";

export default function StudentRegistration() {
  const [form, setForm] = useState({
    name: "",
    rollNumber: "",
    dob: "",
    class: "",
    section: "",
    parentName: "",
    phone: "",
    email: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/students", form);
      setMessage("Student registered successfully.");
      setForm({ name: "", rollNumber: "", dob: "", class: "", section: "", parentName: "", phone: "", email: "" });
    } catch {
      setMessage("Error registering student.");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 600 }}>
      <h2>Register Student</h2>
      <input name="name" placeholder="Student Name" value={form.name} onChange={handleChange} required />
      <input name="rollNumber" placeholder="Roll Number" value={form.rollNumber} onChange={handleChange} required />
      <input type="date" name="dob" value={form.dob} onChange={handleChange} required />
      <select name="class" value={form.class} onChange={handleChange} required>
        <option value="">Select Class</option>
        <option value="Class 1">Class 1</option>
        <option value="Class 2">Class 2</option>
        <option value="Class 3">Class 3</option>
      </select>
      <select name="section" value={form.section} onChange={handleChange} required>
        <option value="">Select Section</option>
        <option value="A">A</option>
        <option value="B">B</option>
        <option value="C">C</option>
      </select>
      <input name="parentName" placeholder="Parent Name" value={form.parentName} onChange={handleChange} required />
      <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <button type="submit">Register</button>
      {message && <p>{message}</p>}
    </form>
  );
}
