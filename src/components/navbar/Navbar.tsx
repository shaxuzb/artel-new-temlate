import { setClose, setResponseOpen } from "@/store/features/sidebarCloseSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Button } from "antd";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";
import { AnimatePresence, motion } from "motion/react";
import Currency from "./components/currency/Currency";
import Notification from "./components/notification/Notification";
import Language from "./components/language/Language";
import Settings from "./components/settings/Settings";
import SelectOrganization from "./SelectOrganization";
import MainCard from "../cards/MainCard";
import LineClampCell from "../tables/components/LineClampCell";
import { MdMenu } from "react-icons/md";
const Navbar = () => {
  const sidebarHide = useAppSelector((state) => state.sidebar.sidebar);
  const title = useAppSelector((state) => state.navbarTitle);
  const dispatch = useAppDispatch();
  return (
    <MainCard className="px-4 py-2 flex items-center relative border-l border-l-border border-b border-b-border rounded-none">
      <div className="flex justify-between w-full max-md:flex-col h-full">
        <div className="flex max-md:flex max-md:justify-between max-md:items-center">
          <div className="flex items-center">
            <AnimatePresence mode="wait">
              {sidebarHide && (
                <motion.div
                  key="sidebar-off"
                  initial={{
                    x: -30,
                    opacity: 0,
                  }}
                  animate={{
                    x: 0,
                    opacity: 1,
                    transition: {
                      delay: 0.1,
                    },
                  }}
                  exit={{
                    x: -30,
                    opacity: 0,
                  }}
                  className="left-4 absolute max-md:hidden"
                >
                  <Button
                    className="!text-black !px-1 !py-1"
                    type="text"
                    onClick={() => {
                      dispatch(setClose(false));
                    }}
                  >
                    <TbLayoutSidebarLeftExpandFilled
                      className="!pointer-events-none"
                      fontSize={22}
                    />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
            <span
              className={`inline-block text-lg text-color-base font-semibold duration-200 ${
                sidebarHide ? "ml-9" : ""
              }  max-md:ml-0`}
            >
              <LineClampCell text={title} />
            </span>
          </div>
          <div className="hidden max-md:block">
            <SelectOrganization />
          </div>
        </div>
        <div className="flex items-center gap-3 max-md:mt-2 max-md:block">
          <div className="max-md:hidden">
            <SelectOrganization />
          </div>
          <div className="flex h-full items-center max-md:justify-between">
            <Currency />
            <div className="flex items-center gap-2 ml-3">
              <div
                className="hidden text-color-base max-md:block cursor-pointer"
                onClick={() => dispatch(setResponseOpen(true))}
              >
                <MdMenu fontSize={22} />
              </div>
              <Notification />
              <Language />
              <Settings />
            </div>
          </div>
        </div>
      </div>
    </MainCard>
  );
};

export default Navbar;
