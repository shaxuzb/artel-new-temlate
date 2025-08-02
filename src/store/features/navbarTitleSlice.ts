import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const organization = "Boshqaruv" as string | null;

const navbarTitleSlice = createSlice({
  name: "organizations",
  initialState: organization,
  reducers: {
    setTopTitle: (_, action: PayloadAction<string | null>) => {
      return action.payload;
    },
  },
});

export const { setTopTitle } = navbarTitleSlice.actions;
export default navbarTitleSlice.reducer;
