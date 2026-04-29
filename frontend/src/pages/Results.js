import React, { useEffect, useState } from "react";
import {
  getResults,
  updateResult,
  deleteResult
} from "../api/api";

function Results() {
  const [results, setResults] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    student: "",
    subject: "",
    marks: ""
  });

  const fetchResults = async () => {
    const data = await getResults();
    setResults(data);
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const handleEdit = (r) => {
    setForm(r);
    setEditId(r._id);
  };

  const handleUpdate = async () => {
    await updateResult(editId, form);
    setEditId(null);
    setForm({ student: "", subject: "", marks: "" });
    fetchResults();
  };

  const handleDelete = async (id) => {
    await deleteResult(id);
    fetchResults();
  };

  return (
    <div>
      <h2>Results</h2>

      {editId && (
        <>
          <input
            value={form.student}
            onChange={(e) =>
              setForm({ ...form, student: e.target.value })
            }
          />
          <input
            value={form.subject}
            onChange={(e) =>
              setForm({ ...form, subject: e.target.value })
            }
          />
          <input
            value={form.marks}
            onChange={(e) =>
              setForm({ ...form, marks: e.target.value })
            }
          />
          <button onClick={handleUpdate}>Update</button>
        </>
      )}

      {results.map((r) => (
        <div key={r._id}>
          {r.student} - {r.subject} - {r.marks}
          <button onClick={() => handleEdit(r)}>Edit</button>
          <button onClick={() => handleDelete(r._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Results;