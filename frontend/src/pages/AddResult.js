import React, { useState } from "react";
import { addResult } from "../api/api";

function AddResult() {
  const [form, setForm] = useState({
    student: "",
    subject: "",
    marks: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addResult(form);
    alert("Result added");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="student" placeholder="Student" onChange={handleChange} />
      <input name="subject" placeholder="Subject" onChange={handleChange} />
      <input name="marks" placeholder="Marks" onChange={handleChange} />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddResult;