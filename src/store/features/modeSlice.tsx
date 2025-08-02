import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const mode = localStorage.getItem("mode")
  ? (localStorage.getItem("mode") as string)
  : "light";

const modeSlice = createSlice({
  name: "mode",
  initialState: mode as string | null,
  reducers: {
    setMode: (_, action: PayloadAction<string | null>) => {
      if (action.payload === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      localStorage.setItem("mode", action.payload || "");
      return action.payload;
    },
    sinchronius: (_, action: PayloadAction<string | null>) => {
      if (action.payload === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return action.payload;
    },
  },
});

export const { setMode, sinchronius } = modeSlice.actions;
export default modeSlice.reducer;
