import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentQuestion: 0,
  remainingTime: 60,
};

const timerSlice = createSlice({
  name: "timer",

  initialState,

  reducers: {},
});

export default timerSlice.reducer;