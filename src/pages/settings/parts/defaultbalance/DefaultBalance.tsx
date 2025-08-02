import MainCard from "@/components/cards/MainCard";
import { AuthToken } from "@/interface/interface";
import MENU_PERMISSIONS_LIST from "@/shared/menyByRole";
import { logout } from "@/store/features/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Tabs, TabsProps } from "antd";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Link, Outlet, useLocation } from "react-router-dom";
const DefaultBalance = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const memoizedSettingMenuTab = useMemo(() => {
    if (user && user.user) {
      const MENUS = [];
      for (
        let index = 0;
        index < MENU_PERMISSIONS_LIST.SETTINGS.length;
        index++
      ) {
        if (!user?.user?.permissions) {
          dispatch(logout());
        }
        if (
          MENU_PERMISSIONS_LIST.SETTINGS[index].tabCode ===
          "BALANCE_DEFAULT_CODE"
        ) {
          MENUS.push(
            ...(MENU_PERMISSIONS_LIST.SETTINGS[index].items ?? []).filter(
              (item: any) => user.user.permissions.includes(item.code)
            )
          );
        }
      }
      return MENUS;
    }
    return [];
  }, []);
  const items: TabsProps["items"] = memoizedSettingMenuTab.map((item) => {
    return {
      key: "/main/settings/default-balance/" + (item.linkData?.path || ""),
      label: (
        <Link
          to={item.linkData?.path || ""}
          className="!duration-[0.05s] px-4 !text-color-base"
        >
          {t(item.linkData?.title || "")}
        </Link>
      ),
    };
  });
  return (
    <div className="flex gap-5">
      <MainCard className="w-full relative">
        <Tabs activeKey={location.pathname} items={items} />
        <Outlet />
      </MainCard>
    </div>
  );
};

export default DefaultBalance;
