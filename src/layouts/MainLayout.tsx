import MainCard from "@/components/cards/MainCard";
import Navbar from "@/components/navbar/Navbar";
import Sidebar from "@/components/sidebar/Sidebar";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { SelectData } from "@/interface/interface";
import { logout } from "@/store/features/authSlice";
import { setWarehouse } from "@/store/features/warehousesSlice";
import {
  hydrateTab,
  setAddTab,
  setClearTab,
} from "@/store/features/tabListSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Button, ConfigProvider, Tabs, TabsProps } from "antd";
import { Suspense, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

const MainLayout = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const tabList = useAppSelector((state) => state.tabList);
  const dispatch = useAppDispatch();
  const axios = useAxios();
  const navigate = useNavigate();
  const location = useLocation();
  const sendNotification = useNotification();
  const handleCheckToken = async () => {
    try {
      const organizations = await axios.get<SelectData[]>(
        "/manual/organizationselectlist"
      );
      if (organizations) {
        if (!warehouseId) {
          dispatch(setWarehouse(organizations.data[0].id));
        }
      }
    } catch (err) {
      if ((err as any).response?.status === 401) {
        sendNotification({
          msg: "Sessiya tugadi qayta login qiling",
          variant: "warning",
        });
        dispatch(logout());
        dispatch(setWarehouse(null));
      }
    }
  };
  useEffect(() => {
    handleCheckToken();
  }, []);
  useEffect(() => {
    const handleOnline = (e: any) => {
      console.log(e);
      console.log("Online!");
    };
    const handleOffline = (e: any) => {
      console.log(e);
      sendNotification({
        msg: "Internet bilan aloqa yuq",
        variant: "error",
      });
      console.log("Offline!");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
  useEffect(() => {
    const cartListStorages = JSON.parse(
      localStorage.getItem("tab-list") || "[]"
    );
    dispatch(hydrateTab(cartListStorages));
  }, [localStorage.getItem("tab-list")]);
  const items: TabsProps["items"] = tabList.map((item) => {
    let pathTab = item.path;

    if (item.queryParams && Object.values(item.queryParams).length > 0) {
      Object.keys(item.queryParams).forEach((itemParams, index) => {
        pathTab +=
          index === 0
            ? `?${itemParams}=${item.queryParams[itemParams]}`
            : `&${itemParams}=${item.queryParams[itemParams]}`;
      });
    }
    return {
      key: pathTab,
      label: t(item.title),
    };
  });

  const onChangeTab = (key: any) => {
    navigate(`/${key}`);
  };
  const handleDeleteEdit = (
    targetKey: React.MouseEvent | React.KeyboardEvent | string,
    action: "add" | "remove"
  ) => {
    if (action === "remove") {
      const targetIndex = tabList.findIndex((pane) => pane.path === targetKey);
      const newPanes = tabList.filter((pane) => pane.path !== targetKey);
      if (newPanes.length && targetKey === location.pathname.slice(1)) {
        const { path } =
          newPanes[
            targetIndex === newPanes.length ? targetIndex - 1 : targetIndex
          ];
        navigate(`/${path}`);
      }
      dispatch(hydrateTab(newPanes));
    }
  };
  useEffect(() => {
    if (tabList.length > 0) {
      const existingItem = tabList.find(
        (item) => item.path === location.pathname.slice(1)
      );
      if (existingItem) {
        dispatch(
          setAddTab({
            code: existingItem?.code ?? "",
            title: existingItem?.title ?? "",
            path: existingItem?.path ?? "",
            queryParams: Object.fromEntries([...searchParams]),
          })
        );
      }
    }
  }, [searchParams, location.pathname, searchParams.toString()]);
  return (
    <Suspense>
      <div className="flex  !box-border">
        <Sidebar />
        <div className="w-full relative overflow-auto ">
          <div className="w-full?">
            <Navbar />
            {tabList.length > 0 && (
              <MainCard className="rounded-none px-4 border-l border-l-border">
                <ConfigProvider
                  theme={{
                    components: {
                      Tabs: {
                        cardBg: "#fff",
                        colorBorderSecondary: "#fff",
                        colorBgContainer: "#e9e9e9",
                        itemSelectedColor: "#000",
                      },
                    },
                  }}
                >
                  <Tabs
                    type="editable-card"
                    className="[&>*.ant-tabs-nav]:!mb-0"
                    hideAdd
                    activeKey={location.pathname.slice(1)}
                    items={items}
                    tabBarExtraContent={{
                      right: (
                        <Button
                          className="mr-3"
                          variant="link"
                          type="text"
                          onClick={() => {
                            dispatch(setClearTab());
                          }}
                        >
                          Tozalash
                        </Button>
                      ),
                    }}
                    onEdit={handleDeleteEdit}
                    onTabClick={onChangeTab}
                  />
                </ConfigProvider>
              </MainCard>
            )}
          </div>
          <div className="p-4 w-full relative">
            <div>
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </Suspense>
  );
};

export default MainLayout;
