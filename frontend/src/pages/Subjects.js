import React, { useState } from "react";

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [name, setName] = useState("");

  const addSubject = () => {
    setSubjects([...subjects, name]);
    setName("");
  };

  return (
    <div>
      <h2>Subjects</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Subject Name"
      />
      <button onClick={addSubject}>Add</button>

      {subjects.map((s, i) => (
        <div key={i}>{s}</div>
      ))}
    </div>
  );
}

export default Subjects;