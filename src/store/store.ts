import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./features/authSlice";
import sidebarSlice from "./features/sidebarCloseSlice";
import warehousesSlice from "./features/warehousesSlice";
import exchangeRateSlice from "./features/exchangeRateSlice";
import navbarTitleSlice from "./features/navbarTitleSlice";
import disableOrganizationsSlice from "./features/disableOrganizationsSlice";
import tabListSlice from "./features/tabListSlice";
import modeSlice from "./features/modeSlice";
export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authSlice,
      warehouse: warehousesSlice,
      exchangeRate: exchangeRateSlice,
      navbarTitle: navbarTitleSlice,
      sidebar: sidebarSlice,
      mode: modeSlice,
      disableOrganization: disableOrganizationsSlice,
      tabList: tabListSlice,
    },
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
