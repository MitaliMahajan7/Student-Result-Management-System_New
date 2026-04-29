import React, { useEffect, useState } from "react";
import {
  getSubjects,
  addSubject,
  updateSubject,
  deleteSubject
} from "../api/api";

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchSubjects = async () => {
    const data = await getSubjects();
    setSubjects(data);
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleAddOrUpdate = async () => {
    if (editId) {
      await updateSubject(editId, { name });
      setEditId(null);
    } else {
      await addSubject({ name });
    }

    setName("");
    fetchSubjects();
  };

  const handleEdit = (subject) => {
    setName(subject.name);
    setEditId(subject._id);
  };

  const handleDelete = async (id) => {
    await deleteSubject(id);
    fetchSubjects();
  };

  return (
    <div>
      <h2>Subjects</h2>

      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={handleAddOrUpdate}>
        {editId ? "Update" : "Add"}
      </button>

      {subjects.map((s) => (
        <div key={s._id}>
          {s.name}
          <button onClick={() => handleEdit(s)}>Edit</button>
          <button onClick={() => handleDelete(s._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Subjects;