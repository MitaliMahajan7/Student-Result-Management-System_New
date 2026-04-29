const BASE_URL = "http://localhost:5000";

// 🔐 Get token from localStorage
const getToken = () => localStorage.getItem("token");

// 🔧 Common headers
const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: getToken()
});


// ======================
// 🔹 STUDENTS
// ======================

export const getStudents = async () => {
  const res = await fetch(`${BASE_URL}/students`, {
    headers: getHeaders()
  });
  return res.json();
};

export const addStudent = async (data) => {
  const res = await fetch(`${BASE_URL}/students`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
  return res.json();
};


// ======================
// 🔹 SUBJECTS
// ======================

export const getSubjects = async () => {
  const res = await fetch(`${BASE_URL}/subjects`, {
    headers: getHeaders()
  });
  return res.json();
};

export const addSubject = async (data) => {
  const res = await fetch(`${BASE_URL}/subjects`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateSubject = async (id, data) => {
  const res = await fetch(`${BASE_URL}/subjects/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteSubject = async (id) => {
  const res = await fetch(`${BASE_URL}/subjects/${id}`, {
    method: "DELETE",
    headers: getHeaders()
  });
  return res.json();
};


// ======================
// 🔹 RESULTS
// ======================

export const getResults = async () => {
  const res = await fetch(`${BASE_URL}/results`, {
    headers: getHeaders()
  });
  return res.json();
};

export const addResult = async (data) => {
  const res = await fetch(`${BASE_URL}/results`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateResult = async (id, data) => {
  const res = await fetch(`${BASE_URL}/results/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteResult = async (id) => {
  const res = await fetch(`${BASE_URL}/results/${id}`, {
    method: "DELETE",
    headers: getHeaders()
  });
  return res.json();
};