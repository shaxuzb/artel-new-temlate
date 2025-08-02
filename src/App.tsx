import { SnackbarProvider, SnackbarProviderProps } from "notistack";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/route";
import { ConfigProvider, theme } from "antd";
import uzUz from "antd/es/locale/uz_UZ";
import "dayjs/locale/uz";
import isoWeek from "dayjs/plugin/isoWeek";

import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import lightMode from "./utils/customTheme";
import { useEffect } from "react";
import { sinchronius } from "./store/features/modeSlice";
dayjs.extend(isoWeek);
dayjs.locale("uz");
const App = () => {
  const themeMode = useAppSelector((state) => state.mode);
  const dispatch = useAppDispatch();
  const customLocale = {
    ...uzUz,
    week: 1,
  };
  const snackBarOptions: SnackbarProviderProps = {
    iconVariant: {
      error: "",
    },
    anchorOrigin: {
      horizontal: "right",
      vertical: "top",
    },
    maxSnack: 3,
  };
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
      },
    },
  });
  useEffect(() => {
    dispatch(sinchronius(themeMode));
  }, []);
  return (
    <ConfigProvider
      locale={customLocale}
      theme={{
        algorithm:
          themeMode === "light" ? theme.defaultAlgorithm : theme.darkAlgorithm,
        ...lightMode,
      }}
    >
      <SnackbarProvider {...snackBarOptions}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </SnackbarProvider>
    </ConfigProvider>
  );
};

export default App;
