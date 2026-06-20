import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allQuestions: [],
  selectedQuestions: [],
};

const questionSlice = createSlice({
  name: "questions",

  initialState,

  reducers: {},
});

export default questionSlice.reducer;