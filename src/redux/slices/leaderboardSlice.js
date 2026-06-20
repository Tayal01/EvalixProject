import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  leaderboard: [],
};

const leaderboardSlice = createSlice({
  name: "leaderboard",

  initialState,

  reducers: {},
});

export default leaderboardSlice.reducer;