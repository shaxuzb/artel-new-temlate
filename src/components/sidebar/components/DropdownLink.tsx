import LineClampAnimation from "@/components/tables/components/LineClampAnimation";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import { AuthToken, MenuRole, SideBarItems } from "@/interface/interface";
import { PaymentTransactionQueryProps } from "@/pages/finance/encashment/Encashment";
import { ProductIncomeQueryProps } from "@/pages/purchase/productincome/ProductIncome";
import { setResponseOpen } from "@/store/features/sidebarCloseSlice";
import { setAddTab } from "@/store/features/tabListSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQueries } from "@tanstack/react-query";
import { Badge, Button, Menu, MenuProps } from "antd";
import dayjs from "dayjs";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import { MdOutlinePushPin, MdPushPin } from "react-icons/md";
import { useLocation, useNavigate } from "react-router-dom";

interface LinkProps {
  route: MenuRole[];
}

type MenuItem = Required<MenuProps>["items"][number];

const DropdownLink: FC<LinkProps> = ({ route }) => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const tabList = useAppSelector((state) => state.tabList);
  const sidebarHide = useAppSelector((state) => state.sidebar.sidebar);
  const responseSidebar = useAppSelector(
    (state) => state.sidebar.responseSidebar
  );
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const axiosPrivate = useAxios();
  const [ComeProductQuery, incashmentQuery] = useQueries({
    queries: [
      {
        queryKey: ["comeProduct", warehouseId],
        queryFn: async () => {
          const { data } = await axiosPrivate.get<ProductIncomeQueryProps>(
            `/comeproduct/getall`,
            {
              params: {
                warehouseId: warehouseId,
                startDate: dayjs().startOf("year").format("YYYY-MM-DD"),
                endDate: dayjs().format("YYYY-MM-DD"),
                statusId: 45,
              },
            }
          );
          return (
            data &&
            data.results.map((item, index) => ({ ...item, indexId: index + 1 }))
          );
        },
        enabled: true,
      },
      {
        queryKey: ["incashmentGetAllSidebar", warehouseId],
        queryFn: async () => {
          const { data } = await axiosPrivate.get<PaymentTransactionQueryProps>(
            `/encashment/getall`,
            {
              params: {
                warehouseId: warehouseId,
                statusId: 2,
              },
            }
          );
          return (
            data &&
            data.results.map((item) => ({
              ...item,
            }))
          );
        },
        enabled: true,
      },
    ],
  });
  const getSelectedKey = (pathname: string) => {
    for (const item of route) {
      const basePath = item.linkData?.path;
      if (item.dropdown && item.items?.length) {
        for (const subItem of item.items) {
          const fullPath = `${basePath}/${subItem.linkData?.path}`;
          if (pathname.startsWith(fullPath)) {
            return fullPath;
          }
        }
      }
      if (pathname.startsWith(basePath)) {
        return basePath;
      }
    }
    return pathname;
  };
  const handleAddTabItem = (path: string, item: SideBarItems) => {
    dispatch(
      setAddTab({
        path: path,
        code: item.code ?? "",
        title: item.linkData?.title ?? "",
      })
    );
  };
  const items: MenuItem[] = route.map((itemParent, indexParent) => {
    const isDropdown = itemParent.dropdown && itemParent.items?.length;
    return {
      key: itemParent.linkData?.path || `parent-${indexParent}`,
      label: isDropdown ? (
        <div className="flex items-center justify-between w-[85%]">
          <LineClampCell text={t(itemParent.dropdownName || "")} />
          <Badge
            {...(itemParent.linkData.path === "main/purchase"
              ? ComeProductQuery.data &&
                ComeProductQuery.data?.length > 0 && {
                  color: "red",
                }
              : itemParent.linkData.path === "main/finance" &&
                incashmentQuery.data &&
                incashmentQuery.data?.length > 0 && {
                  color: "red",
                })}
            size="small"
            classNames={{
              indicator: "!text-[12px]",
            }}
            offset={[5, 0]}
          ></Badge>
        </div>
      ) : (
        t(itemParent.linkData.title || "")
      ),
      onClick: () => {
        if (
          !isDropdown &&
          location.pathname.slice(1) !== itemParent.linkData.path
        ) {
          if (responseSidebar) {
            dispatch(setResponseOpen(!responseSidebar));
          }
          navigate(itemParent.linkData.path);
        }
      },
      icon: (
        <Badge
          {...(sidebarHide && itemParent.linkData.path === "main/purchase"
            ? ComeProductQuery.data &&
              ComeProductQuery.data?.length > 0 && {
                dot: true,
              }
            : sidebarHide &&
              itemParent.linkData.path === "main/finance" &&
              incashmentQuery.data &&
              incashmentQuery.data?.length > 0 && {
                dot: true,
              })}
          size="small"
          className="!inline-block"
          offset={[0, 0]}
        >
          {itemParent.iconName}
        </Badge>
      ),
      ...(isDropdown
        ? {
            children: itemParent.items
              ?.filter((item) =>
                user?.user?.permissions?.some((perm) => perm === item.code)
              )
              ?.map((item) => ({
                key: `${itemParent.linkData.path}/${item.linkData?.path}`,
                className:
                  "!pl-[25px] !flex !items-center text-animation-trick-parent",

                label: (
                  <div className="!flex !w-full relative">
                    <span className="flex items-center justify-between w-[100%] pr-5">
                      <span className="w-[155px]">
                        <LineClampAnimation
                          text={t(item.linkData?.title || "")}
                        />
                      </span>
                    </span>
                    <div className="absolute -top-2.5 right-0">
                      <Badge
                        {...(item.code === "COMEPRODUCT_VIEW"
                          ? {
                              count: ComeProductQuery.data?.length,
                            }
                          : item.code === "ENCASHMENT_VIEW" && {
                              count: incashmentQuery.data?.length,
                            })}
                        size="small"
                        classNames={{
                          indicator: "!text-[12px]",
                        }}
                        offset={[-11, -3]}
                      ></Badge>
                    </div>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddTabItem(
                          `${itemParent.linkData.path}/${item.linkData?.path}`,
                          item
                        );
                      }}
                      type="text"
                      className="!w-5 !h-5 !z-20 !absolute -right-0.5 top-1/2 -translate-y-1/2 menu-pin-button"
                      icon={
                        tabList.find(
                          (tabItem) =>
                            tabItem.path ===
                            `${itemParent.linkData.path}/${item.linkData?.path}`
                        ) ? (
                          <MdPushPin fontSize={12} />
                        ) : (
                          <MdOutlinePushPin fontSize={12} />
                        )
                      }
                    />
                  </div>
                ),
                onClick: () => {
                  if (responseSidebar) {
                    dispatch(setResponseOpen(!responseSidebar));
                  }
                  if (
                    location.pathname.slice(1) !==
                    `${itemParent.linkData.path}/${item.linkData?.path}`
                  ) {
                    navigate(
                      `${itemParent.linkData.path}/${item.linkData?.path}`
                    );
                  }
                },
                icon: item.iconName,
              })),
          }
        : {}),
    };
  });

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

export default DropdownLink;
