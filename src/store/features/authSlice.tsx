import { AuthToken } from "@/interface/interface";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define user type (adjust as needed)

// Define auth state type
export interface AuthState {
  user: AuthToken | null;
}

// Get initial state from local storage
const storedUser = localStorage.getItem("login");
const initialState: AuthState = {
  user: storedUser ? (JSON.parse(storedUser) as AuthToken) : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<AuthToken>) => {
      state.user = action.payload;
      localStorage.setItem("login", JSON.stringify(action.payload));
    },
    logout: (state) => {
      
      state.user = null;
      localStorage.clear();
      // localStorage.removeItem("login");
    },
  },
});

// Export actions & reducer
export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
