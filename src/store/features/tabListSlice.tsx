import { TabsData } from "@/interface/interface";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define the type for a favourite item

// Define the type for the initial state
type CardListState = TabsData[];

// Initial state
const initialState: CardListState = [];

const tabListSlice = createSlice({
  name: "cartList",
  initialState,
  reducers: {
    setAddTab: (state, action: PayloadAction<TabsData>) => {
      const existingItem = state.find(
        (item) =>
          item.path === action.payload.path
      );
      if (existingItem) {
        const updatedCartList = state.map(item =>
          item.path === action.payload.path ? action.payload : item
        );
        localStorage.setItem("tab-list", JSON.stringify(updatedCartList));
        return updatedCartList;
      } else {
        const updatedCartList = [...state, action.payload];
        localStorage.setItem("tab-list", JSON.stringify(updatedCartList));
        return updatedCartList;
      }
    },
   
    setDeleteTab: (state, action: PayloadAction<TabsData>) => {
      const filtered = state.filter(
        (item) =>
          item.path !== action.payload.path
      );
      
        localStorage.setItem("tab-list", JSON.stringify(filtered));
        return filtered;
    },
   
    setClearTab: () => {
      
      localStorage.setItem("tab-list", JSON.stringify([]));
      return [];
    },
    hydrateTab: (_, action: PayloadAction<CardListState>) => {
      localStorage.setItem("tab-list", JSON.stringify(action.payload));
      return action.payload;
    },
  },
});

export const {
  setAddTab,
  setDeleteTab,
  setClearTab,
  hydrateTab,
} = tabListSlice.actions;

export default tabListSlice.reducer;
