import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  answers: {},
};

const answerSlice = createSlice({
  name: "answers",

  initialState,

  reducers: {},
});

export default answerSlice.reducer;