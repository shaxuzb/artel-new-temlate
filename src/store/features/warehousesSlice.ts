import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const warehouse = localStorage.getItem("warehouses")
  ? parseInt(localStorage.getItem("warehouses") as string)
  : null;

const warehouseSlice = createSlice({
  name: "warehouses",
  initialState: warehouse as number | null,
  reducers: {
    setWarehouse: (_, action: PayloadAction<number | null>) => {
      localStorage.setItem("warehouses", action.payload?.toString() || "");
      return action.payload;
    },
  },
});

export const { setWarehouse } = warehouseSlice.actions;
export default warehouseSlice.reducer;
