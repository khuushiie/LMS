
import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "learnhub_course_progress_by_user";
const SESSION_KEY = "learnhub_session";

const getCurrentUserId = () => {
  try {
    const user = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    return user?.id ? String(user.id) : null;
  } catch {
    return null;
  }
};

const loadAllProgress = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
};

const initialUserId = getCurrentUserId();
const allSavedProgress = loadAllProgress();

const initialState = {
  activeUserId: initialUserId,
  byUser: allSavedProgress,
  byCourse: initialUserId
    ? allSavedProgress[initialUserId] || {}
    : {},
};

const saveProgress = (byUser) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(byUser));
  } catch (error) {
    console.error("Could not save course progress:", error);
  }
};

const progressSlice = createSlice({
  name: "progress",
  initialState,

  reducers: {
    toggleLesson: (state, action) => {
      const { courseId, lessonId } = action.payload;

      if (!state.activeUserId) return;

      const userId = state.activeUserId;
      const courseKey = String(courseId);

      if (!state.byUser[userId]) {
        state.byUser[userId] = {};
      }

      if (!state.byUser[userId][courseKey]) {
        state.byUser[userId][courseKey] = [];
      }

      const completedLessons = state.byUser[userId][courseKey];
      const lessonIndex = completedLessons.indexOf(lessonId);

      if (lessonIndex === -1) {
        completedLessons.push(lessonId);
      } else {
        completedLessons.splice(lessonIndex, 1);
      }

      state.byCourse = state.byUser[userId];

      saveProgress(state.byUser);
    },

    resetCourseProgress: (state, action) => {
      if (!state.activeUserId) return;

      const userId = state.activeUserId;
      const courseId = String(action.payload);

      if (state.byUser[userId]) {
        delete state.byUser[userId][courseId];
      }

      state.byCourse = state.byUser[userId] || {};

      saveProgress(state.byUser);
    },
  },

  extraReducers: (builder) => {
    // Switch to the logged-in user's progress
    builder.addCase("auth/login/fulfilled", (state, action) => {
      const userId = String(action.payload.id);

      state.activeUserId = userId;

      if (!state.byUser[userId]) {
        state.byUser[userId] = {};
      }

      state.byCourse = state.byUser[userId];
      saveProgress(state.byUser);
    });

    // New accounts always start with their own progress
    builder.addCase("auth/signup/fulfilled", (state, action) => {
      const userId = String(action.payload.id);

      state.activeUserId = userId;

      if (!state.byUser[userId]) {
        state.byUser[userId] = {};
      }

      state.byCourse = state.byUser[userId];
      saveProgress(state.byUser);
    });

    // Clear active progress on logout
    builder.addCase("auth/logout", (state) => {
      state.activeUserId = null;
      state.byCourse = {};
    });
  },
});

export const { toggleLesson, resetCourseProgress } =
  progressSlice.actions;

export const selectCourseProgress = (state, courseId) =>
  state.progress.byCourse[String(courseId)] || [];

export default progressSlice.reducer;

