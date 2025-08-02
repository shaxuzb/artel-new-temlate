import DownloadButton from "@/components/actions/DownloadButton";
import MainCard from "@/components/cards/MainCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import useAxios from "@/hooks/useAxios";
import {
  StoreProfitChildProductsData,
  StoreProfitData,
} from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, ConfigProvider, Table, TableColumnsType } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { MdDownload } from "react-icons/md";
import { useSearchParams } from "react-router-dom";
interface PaymentTransactionQueryProps {
  results: StoreProfitData[];
}
const StoreProfit = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const sharedOnCell = (val: StoreProfitData) => {
    if (val.parentData) {
      return { colSpan: 0 };
    }

    return {};
  };
  const tableColumnLabels: TableColumnsType<StoreProfitData> = [
    {
      title: "Tashkilot",
      align: "start",
      children: [
        {
          dataIndex: "indexId",
          title: t("T/r"),
          fixed: "left",
          width: 50,
          onCell: (val) => {
            if (!val.parentData)
              return {
                className: "[&_span]:!hidden [&_button]:!hidden text-center",
              };
            return {
              colSpan: 2,
              align: "left",
              style: {
                backgroundColor: "#F4FBFF",
              },
            };
          },
          ellipsis: true,
        },
        {
          dataIndex: "counterParty",
          title: t("Yetkazib beruvchi"),
          fixed: "left",
          width: 200,
          className: "text-nowrap",
          align: "center",

          onCell: sharedOnCell,
        },
      ],
    },
    {
      dataIndex: "saleSum",
      title: t("Sotuv"),
      width: 140,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
      onCell: (val) => {
        if (val.parentData) {
          return {
            style: {
              backgroundColor: "#31b0ff0d",
            },
          };
        } else {
          return {};
        }
      },
    },
    {
      dataIndex: "purchaseSum",
      title: t("Tannarx"),
      width: 180,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
      onCell: (val) => {
        if (val.parentData) {
          return {
            style: {
              backgroundColor: "#31b0ff0d",
            },
          };
        } else {
          return {};
        }
      },
    },
    {
      dataIndex: "profit",
      title: t("Foyda"),
      width: 150,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
      onCell: (val) => {
        if (val.parentData) {
          return {
            style: {
              backgroundColor: "#31b0ff0d",
            },
          };
        } else {
          return {};
        }
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["storeprofitreport", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `/storeprofitreport/getall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
          },
        }
      );
      return (
        data &&
        data.results.map((item, index) => ({
          ...item,
          indexId: item.organization,
          parentData: true,
          key: `${index + 1}`,
          children: item.tables.map((itemChild, indexChild) => ({
            ...itemChild,
            indexId: indexChild + 1,
            renderExpand: true,
            key: `${index + 100}${indexChild + 1}`,
          })),
        }))
      );
    },
    enabled: true,
  });

  const tableColumnChildLabels: TableColumnsType<StoreProfitChildProductsData> =
    [
      {
        title: "Mahsulot",
        align: "start",
        children: [
          {
            dataIndex: "client",
            title: t("Mijoz"),
            fixed: "left",
            width: 300,
            onCell: (val) => {
              if (!val.parentData) return {};
              return {
                colSpan: 1,
                align: "left",
                style: {
                  backgroundColor: "#F4FBFF",
                },
              };
            },
            ellipsis: true,
          },
          {
            dataIndex: "quantity",
            title: t("Miqdori"),
            width: 150,
            align: "center",
            onCell: (val) => {
              if (val.parentData) {
                return {
                  colSpan: 1,
                  style: {
                    backgroundColor: "#F4FBFF",
                  },
                };
              }

              return {};
            },
          },
          {
            dataIndex: "soldPrice",
            title: t("Sotilgan summa"),
            width: 150,
            align: "center",
            render: (value) => {
              return (
                <span className={`${value < 0 && "text-[#F44336]"}`}>
                  {value ? numberSpacing(value) + " $" : ""}
                </span>
              );
            },
            onCell: (val) => {
              if (val.parentData) {
                return {
                  colSpan: 1,
                  style: {
                    backgroundColor: "#F4FBFF",
                  },
                };
              }

              return {};
            },
          },
          {
            dataIndex: "purchasePrice",
            title: t("Tannarx"),
            width: 150,
            align: "center",
            render: (value) => {
              return (
                <span className={`${value < 0 && "text-[#F44336]"}`}>
                  {value ? numberSpacing(value) + " $" : ""}
                </span>
              );
            },
            onCell: (val) => {
              if (val.parentData) {
                return {
                  colSpan: 1,
                  style: {
                    backgroundColor: "#F4FBFF",
                  },
                };
              }

              return {};
            },
          },
          {
            dataIndex: "profit",
            title: t("Jami foyda"),
            width: 150,
            align: "center",
            render: (value) => {
              return (
                <span className={`${value < 0 && "text-[#F44336]"}`}>
                  {value ? numberSpacing(value) + " $" : ""}
                </span>
              );
            },
            onCell: (val) => {
              if (val.parentData) {
                return {
                  colSpan: 1,
                  style: {
                    backgroundColor: "#F4FBFF",
                  },
                };
              }

              return {};
            },
          },
        ],
      },
    ];
  useEffect(() => {
    dispatch(setTopTitle(t("Magazin foydasi")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <div>
        <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
          <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-between items-center">
            <div className="flex gap-3">
              <div className="w-[270px]">
                <StartEndDateFilter />
              </div>
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
            <DownloadButton
              permission="SETTLEMENT_REPORT_CASHBOX_DOWNLOAD"
              path={"cashfirmsettlementreport/downloadexcel"}
              fileName="Kassa hisobot"
              icon={<MdDownload fontSize={22} />}
              customParams={{
                paymentSystemTypeId: 2,
              }}
            />
            <div>
              <Button
                className="!rounded-full"
                variant="link"
                type="text"
                onClick={() => refetch()}
                icon={<BiRefresh fontSize={22} />}
              />
            </div>
          </MainCard>
        </div>
      </div>
      <MainCard className="rounded-lg relative">
        <ConfigProvider
          theme={{
            components: {
              Table: {
                headerBg: "#0373b3",
                cellPaddingBlock: 5,
                headerColor: "#fff",
              },
            },
          }}
        >
          <Table
            columns={tableColumnLabels}
            bordered
            expandable={{
              expandedRowRender: (e) => {
                if (!e.renderExpand) return null;

                return (
                  <ConfigProvider
                    theme={{
                      components: {
                        Table: {
                          headerBg: "#989898",
                          cellPaddingBlock: 5,
                          borderRadiusLG: 0,
                          lineHeight: 1,
                          headerColor: "#fff",
                        },
                      },
                    }}
                  >
                    <Table
                      columns={tableColumnChildLabels}
                      bordered
                      dataSource={e.products.map((itemParent, indexParent) => ({
                        ...itemParent,
                        key: `${indexParent + 1}`,
                        parentData: true,
                        client: itemParent.product,
                        children: itemParent.clients.map((item, index) => ({
                          ...item,
                          key: `${indexParent + 100}${index + 1}`,
                        })),
                      }))}
                      className="!my-3"
                      pagination={false}
                    />
                  </ConfigProvider>
                );
              },
            }}
            loading={isLoading || isFetching}
            dataSource={data ? data : []}
            scroll={{ y: "calc(100vh - 260px)", x: "100%" }}
            pagination={false}
          />
        </ConfigProvider>
      </MainCard>
    </Fragment>
  );
};

export default StoreProfit;
