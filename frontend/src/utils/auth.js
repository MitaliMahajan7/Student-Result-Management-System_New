export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const getRole = () => {
  const user = getUser();
  return user?.role;
};

export const isAdmin = () => getRole() === "admin";
export const isStudent = () => getRole() === "student";
export const isTeacher = () => getRole() === "teacher";