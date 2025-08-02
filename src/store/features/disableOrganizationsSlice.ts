import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const disableOrganization = false;

const disableOrganizationsSlice = createSlice({
  name: "disableOrganizations",
  initialState: disableOrganization as boolean,
  reducers: {
    setDisableOrganization: (_, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});

export const { setDisableOrganization } = disableOrganizationsSlice.actions;
export default disableOrganizationsSlice.reducer;
