import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const exchangeRate = localStorage.getItem("exchangeRate")
  ? parseInt(localStorage.getItem("exchangeRate") as string)
  : null;

const exchangeRateSlice = createSlice({
  name: "exchangeRate",
  initialState: exchangeRate as number | null,
  reducers: {
    setExchangeRate: (_, action: PayloadAction<number | null>) => {
      localStorage.setItem("exchangeRate", action.payload?.toString() || "");
      return action.payload;
    },
  },
});

export const { setExchangeRate } = exchangeRateSlice.actions;
export default exchangeRateSlice.reducer;
