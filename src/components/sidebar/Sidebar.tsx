import logo from "@/assets/logo/dilleruz.svg";
import logoWhite from "@/assets/logo/dilleruzwhite.svg";
import { CustomScroll } from "react-custom-scroll";
import MENU_PERMISSIONS_LIST from "@/shared/menyByRole";
import { useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout } from "@/store/features/authSlice";
import DropdownLink from "./components/DropdownLink";
import LinkItem from "./components/LinkItem";
import { Button, ConfigProvider, Drawer } from "antd";
import { TbLayoutSidebarLeftCollapseFilled } from "react-icons/tb";
import { AuthToken } from "@/interface/interface";
import { setClose, setResponseOpen } from "@/store/features/sidebarCloseSlice";
import { motion } from "motion/react";
import MainCard from "../cards/MainCard";
import color from "@/shared/colors";

const Sidebar = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const sidebarHide = useAppSelector((state) => state.sidebar.sidebar);
  const responseSidebar = useAppSelector(
    (state) => state.sidebar.responseSidebar
  );
  const mode = useAppSelector((state) => state.mode);
  const memoizedMenus = useMemo(() => {
    if (user && user.user) {
      let topMenus = [];
      let bottomMenus = [];
      for (let index = 0; index < MENU_PERMISSIONS_LIST.TOP.length; index++) {
        if (!user?.user?.permissions) {
          dispatch(logout());
        }
        if (
          user.user.permissions.find(
            (item) => item === MENU_PERMISSIONS_LIST.TOP[index].code
          ) ||
          (MENU_PERMISSIONS_LIST.TOP[index].code === "DROPDOWN" &&
            MENU_PERMISSIONS_LIST.TOP[index].items?.some((item) =>
              user.user.permissions.find((item2) => item2 === item.code)
            ))
        ) {
          topMenus.push({
            ...MENU_PERMISSIONS_LIST.TOP[index],
          });
        }
      }
      for (
        let index = 0;
        index < MENU_PERMISSIONS_LIST.BOTTOM.length;
        index++
      ) {
        if (!user?.user?.permissions) {
          dispatch(logout());
        }
        if (
          user.user.permissions.find(
            (item) => item === MENU_PERMISSIONS_LIST.BOTTOM[index].code
          ) ||
          MENU_PERMISSIONS_LIST.BOTTOM[index].code === "SETTINGS"
        ) {
          bottomMenus.push({
            ...MENU_PERMISSIONS_LIST.BOTTOM[index],
          });
        }
      }
      return {
        TOP: topMenus,
        BOTTOM: bottomMenus,
      };
    }
    return {
      TOP: [],
      BOTTOM: [],
    };
  }, []);
  return (
    <MainCard
      className={`sticky top-0 h-full max-md:hidden ${
        sidebarHide ? "w-[54px]" : "w-[300px]"
      } duration-300 rounded-none shadow z-10`}
    >
     
          <motion.div
            key="sidebar-on"
            initial={{
              x: -30,
              opacity: 0,
              transition: {
                duration: 0.1,
              },
            }}
            animate={{
              x: 0,
              opacity: 1,
              transition: {
                duration: 0,
              },
            }}
            exit={{
              x: -30,
              opacity: 0,
              transition: {
                duration: 0.1,
              },
            }}
            className="!absolute -right-4 top-1/2 max-md:hidden !z-50 -translate-y-1/2"
          >
            <Button
              className="!text-black !rounded-full !px-0 !py-0 !w-7 !h-7"
              type="default"
              variant="solid"
              onClick={() => {
                dispatch(setClose(!sidebarHide));
              }}
              icon={
                <TbLayoutSidebarLeftCollapseFilled
                  className="!text-color-base"
                  fontSize={16}
                />
              }
            />
          </motion.div>
       
      <div className="sticky h-screen top-0">
        <div className="h-screen flex flex-col">
          <div
            className="relative flex justify-center items-center h-16 w-full  mt-3"
            aria-description="header"
          >
            <div
              className={`w-full flex justify-center items-center overflow-hidden gap-2`}
            >
              <div
                style={{
                  width: sidebarHide ? 36 : 145,
                }}
                className="duration-200 overflow-hidden"
              >
                <img
                  width={145}
                  src={mode === "light" ? logo : logoWhite}
                  className="duration-300 whitespace-nowrap object-center max-w-none"
                  alt="artel logo"
                />
              </div>
             
             
            </div>
          </div>
          <CustomScroll className="!bg-transparent" heightRelativeToParent={"100%"}>
            <ConfigProvider
              theme={{
                components: {
                  Menu: {
                    itemSelectedBg:
                      mode === "dark" ? color.baseColor : "#422afb1f",
                    itemSelectedColor: mode === "dark" ? "#fff" : "#422afb",
                    horizontalItemSelectedColor: "#fff",
                    iconSize: 21,
                    colorIcon: "#000",
                    colorIconHover: "#422afb",
                  },
                },
              }}
            >
              <div className="flex flex-col h-full justify-between items-center">
                <div aria-description="main" className="px-1 w-full">
                  <DropdownLink route={memoizedMenus.TOP} />
                </div>
                <div aria-description="footer" className="w-full pb-4">
                  <div aria-description="main" className="px-1 mt-4 w-full">
                    <LinkItem route={memoizedMenus.BOTTOM} />
                  </div>
                </div>
              </div>
            </ConfigProvider>
          </CustomScroll>
        </div>
      </div>

      <Drawer
        title={false}
        closable={false}
        classNames={{
          body: "!p-0",
        }}
        open={responseSidebar}
        onClose={() => dispatch(setResponseOpen(!responseSidebar))}
        placement="left"
        width={300}
      >
        <div className="sticky h-screen top-0">
          <div className="h-screen flex flex-col">
            <div
              className="relative flex justify-center items-center h-16 w-full  mt-3"
              aria-description="header"
            >
              <div
                className={`w-full flex justify-center items-center overflow-hidden gap-2`}
              >
                <div
                  style={{
                    width: sidebarHide ? 36 : 145,
                  }}
                  className="duration-200 overflow-hidden"
                >
                  <img
                    width={145}
                    src={mode === "light" ? logo : logoWhite}
                    className="duration-300 whitespace-nowrap object-center max-w-none"
                    alt="artel logo"
                  />
                </div>
              </div>
            </div>
            <CustomScroll heightRelativeToParent={"100%"}>
              <ConfigProvider
                theme={{
                  components: {
                    Menu: {
                      itemSelectedBg:
                        mode === "dark" ? color.baseColor : "#422afb1f",
                      itemSelectedColor: mode === "dark" ? "#fff" : "#422afb",
                      horizontalItemSelectedColor: "#fff",
                      iconSize: 21,
                      colorIcon: "#000",
                      colorIconHover: "#422afb",
                    },
                  },
                }}
              >
                <div className="flex flex-col h-full justify-between items-center">
                  <div aria-description="main" className="px-1 w-full">
                    <DropdownLink route={memoizedMenus.TOP} />
                  </div>
                  <div aria-description="footer" className="w-full pb-4">
                    <div aria-description="main" className="px-1 mt-4 w-full">
                      <LinkItem route={memoizedMenus.BOTTOM} />
                    </div>
                  </div>
                </div>
              </ConfigProvider>
            </CustomScroll>
          </div>
        </div>
      </Drawer>
    </MainCard>
  );
};

export default Sidebar;
