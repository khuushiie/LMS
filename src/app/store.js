import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import progressReducer from "../features/progress/progressSlice";
import leaderboardReducer from "../features/leaderboard/leaderboardSlice";
import courseReducer from "../features/courses/courseSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    progress: progressReducer,
    leaderboard: leaderboardReducer,
    courses: courseReducer,
  },
});
