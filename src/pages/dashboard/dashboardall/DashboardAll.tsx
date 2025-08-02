import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch } from "@/store/hooks";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const DashboardAll = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.dashboard.dashboardAll.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full h-[calc(100vh_-_50px)] bg-gray-400 flex justify-center items-center">
      DashboardAll
    </div>
  );
};

export default DashboardAll;
