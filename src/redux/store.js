import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./slices/userSlice";
import questionReducer from "./slices/questionSlice";
import answerReducer from "./slices/answerSlice";
import timerReducer from "./slices/timerSlice";
import leaderboardReducer from "./slices/leaderboardSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    questions: questionReducer,
    answers: answerReducer,
    timer: timerReducer,
    leaderboard: leaderboardReducer,
  },
});
