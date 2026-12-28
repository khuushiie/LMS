import { createSlice } from "@reduxjs/toolkit";
import { getRegisteredStudents } from "../../data/students";
import { courses } from "../courses/courseData";

const initialState = {
  students: getRegisteredStudents(),
};

const leaderboardSlice = createSlice({
  name: "leaderboard",
  initialState,

  reducers: {
    refreshLeaderboard: (state) => {
      state.students = getRegisteredStudents();
    },
  },

  extraReducers: (builder) => {
    // Add a newly registered student
    builder.addCase("auth/signup/fulfilled", (state, action) => {
      const newStudent = action.payload;

      if (newStudent.role !== "student") return;

      const alreadyExists = state.students.some(
        (student) => student.id === newStudent.id
      );

      if (!alreadyExists) {
        state.students.push(newStudent);
      }
    });

    // Update a student's displayed name after profile changes
    builder.addCase("auth/updateProfile/fulfilled", (state, action) => {
      const updatedUser = action.payload;

      state.students = state.students.map((student) =>
        student.id === updatedUser.id
          ? { ...student, ...updatedUser }
          : student
      );
    });
  },
});

export const { refreshLeaderboard } = leaderboardSlice.actions;

// Calculate XP using completed lessons
const calculateStudentXP = (studentProgress = {}) => {
  let totalXP = 0;

  courses.forEach((course) => {
    const completedLessons =
      studentProgress[String(course.id)] || [];

    const modules = course.modules || [];

    // 10 XP for each completed lesson
    totalXP += completedLessons.length * 10;

    let completedModuleCount = 0;
    let totalCourseLessons = 0;
    let completedCourseLessons = 0;

    modules.forEach((module) => {
      const moduleLessons = module.lessons || [];

      totalCourseLessons += moduleLessons.length;

      const completedInModule = moduleLessons.filter((lesson) =>
        completedLessons.includes(lesson.id)
      ).length;

      completedCourseLessons += completedInModule;

      // 30 bonus XP for completing an entire module
      if (
        moduleLessons.length > 0 &&
        completedInModule === moduleLessons.length
      ) {
        completedModuleCount += 1;
      }
    });

    totalXP += completedModuleCount * 30;

    // 100 bonus XP for completing the entire course
    if (
      totalCourseLessons > 0 &&
      completedCourseLessons === totalCourseLessons
    ) {
      totalXP += 100;
    }
  });

  return totalXP;
};

// Get the complete leaderboard with calculated ranks
export const selectLeaderboard = (state) => {
  const students = state.leaderboard.students || [];
  const progressByUser = state.progress.byUser || {};
  const currentUserId = state.auth.user?.id;

  return students
    .map((student) => {
      const progress =
        progressByUser[String(student.id)] || {};

      return {
        ...student,
        points: calculateStudentXP(progress),
        isCurrentUser:
          String(student.id) === String(currentUserId),
      };
    })
    .sort((a, b) => {
      // Higher XP comes first
      if (b.points !== a.points) {
        return b.points - a.points;
      }

      // Consistent ordering when XP is equal
      return a.name.localeCompare(b.name);
    })
    .map((student, index) => ({
      ...student,
      rank: index + 1,
    }));
};

export const selectCurrentStudentRank = (state) => {
  const leaderboard = selectLeaderboard(state);

  return leaderboard.find((student) => student.isCurrentUser) || null;
};

export default leaderboardSlice.reducer;
