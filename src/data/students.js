const USERS_KEY = "learnhub_users";

export const getRegisteredStudents = () => {
  try {
    const users = JSON.parse(
      localStorage.getItem(USERS_KEY) || "[]"
    );

    return users
      .filter((user) => user.role === "student")
      .map(({ password, ...safeUser }) => safeUser);
  } catch {
    return [];
  }
};

export const getStudentById = (students, userId) => {
  return students.find(
    (student) => String(student.id) === String(userId)
  );
};
