import { AuthToken, SideBarItems } from "@/interface/interface";
import { Logout, Profile, ProfileUser } from "@/shared/customIcons";
import { logout } from "@/store/features/authSlice";
import { setWarehouse } from "@/store/features/warehousesSlice";
import { setResponseOpen } from "@/store/features/sidebarCloseSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Dropdown, Menu, MenuProps } from "antd";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
interface LinkProps {
  route: SideBarItems[];
}

type MenuItem = Required<MenuProps>["items"][number];

const LinkItem: FC<LinkProps> = ({ route }) => {
  const { t } = useTranslation();
  const sidebarHide = useAppSelector((state) => state.sidebar.sidebar);
  const responseSidebar = useAppSelector(
    (state) => state.sidebar.responseSidebar
  );
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const location = useLocation();
  const dispatch = useAppDispatch();
  const dropdownItem: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <div className="flex gap-2">
          <div className="w-6 mt-0">
            <ProfileUser />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">{user?.user.fullName}</span>
            <span className="text-xs text-word-secondary">
              {user?.user.role}
            </span>
          </div>
        </div>
      ),
    },
    {
      type: "divider",
    },
    {
      key: "2",
      label: (
        <div className="flex items-center gap-3">
          <div className="w-4.5 mt-0">
            <Logout />
          </div>
          <div>
            <span>Chiqish</span>
          </div>
        </div>
      ),
      onClick: () => {
        dispatch(logout());
        dispatch(setWarehouse(null));
      },
    },
  ];
  // Menyuni yaratish
  const getSelectedKey = (pathname: string) => {
    const matchedItem = route.find((item) =>
      pathname.startsWith(item.linkData?.path || "")
    );
    return matchedItem?.linkData?.path || pathname;
  };
  const items: MenuItem[] = [
    ...route.map((itemParent, indexParent) => ({
      key: itemParent.linkData?.path || `parent-${indexParent}`,
      label: t(itemParent.linkData?.title || ""),
      onClick: () => {
        if (responseSidebar) {
          dispatch(setResponseOpen(!responseSidebar));
        }
        if (location.pathname.slice(1) !== (itemParent.linkData?.path ?? "")) {
          navigate(itemParent.linkData?.path ?? "");
        }
      },
      icon: itemParent.iconName,
    })),
    {
      key: "custom-item",
      label: (
        <Dropdown
          trigger={["click"]}
          autoAdjustOverflow
          placement="topRight"
          menu={{ items: dropdownItem }}
          disabled={sidebarHide}
        >
          <div>{user?.user.fullName}</div>
        </Dropdown>
      ),
      ...(sidebarHide && {
        children: dropdownItem,
      }),
      icon: (
        <div>
          <Profile />
        </div>
      ),
    },
  ]; 

  return (
    <Menu
      className="!px-0"
      mode="inline"
      style={{ padding: 30 }}
      inlineCollapsed={sidebarHide}
      selectedKeys={[getSelectedKey(location.pathname.slice(1))]} // Aktiv menyu yo‘nalishi
      items={items}
    />
  );
};

export default LinkItem;
