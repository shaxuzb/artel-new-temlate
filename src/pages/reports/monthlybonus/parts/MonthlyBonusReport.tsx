import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { ConfigProvider, Table, TableColumnsType } from "antd";
import useAxios from "@/hooks/useAxios";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { MonthlyBonusReportData } from "@/interface/interface";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useWindowSize from "@/hooks/useWindowSize";
import SupplierFilter from "@/components/filters/filterfields/SupplierFilter";

export default function MonthlyBonusReport() {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const [searchParams] = useSearchParams();
  const { height } = useWindowSize();
  const { t } = useTranslation();
  const axiosPrivate = useAxios();
  const dispatch = useAppDispatch();
  const sharedOnCell = (val: MonthlyBonusReportData) => {
    if (!val.parentData) return {};
    return {
      colSpan: 1,
      style: {
        backgroundColor: "#F4FBFF",
      },
    };
  };
  const tableColumnLabels: TableColumnsType<MonthlyBonusReportData> = [
    {
      title: "Mijoz",
      align: "start",
      children: [
        {
          dataIndex: "indexId",
          title: t("T/r"),
          width: 50,
          onCell: (val) => {
            if (!val.parentData)
              return {
                className: "[&_span]:!hidden [&_button]:!hidden text-center",
              };
            return {
              colSpan: 3,
              align: "left",

              style: {
                backgroundColor: "#F4FBFF",
                fontWeight: 600,
              },
            };
          },
        },
        {
          dataIndex: "product",
          title: t("Mahsulot nomi"),
          width: 250,
          render: (value) => <LineClampCell text={value} />,
          onCell: (val) => {
            if (!val.parentData) return {};
            return {
              colSpan: 0,
              style: {
                backgroundColor: "#F4FBFF",
              },
            };
          },
        },
        {
          dataIndex: "productType",
          render: (value) => <LineClampCell text={value} />,
          title: t("Nomi"),
          width: 200,
          ellipsis: true,
          onCell: (val) => {
            if (!val.parentData) return {};
            return {
              colSpan: 0,
              style: {
                backgroundColor: "#F4FBFF",
              },
            };
          },
        },
      ],
    },
    {
      title: "Standart",
      align: "center",
      children: [
        {
          dataIndex: "standardDiscount",
          title: t("Standart foyda"),
          align: "center",
          width: 100,
          render: (value) => {
            return value ? numberSpacing(value) + " $" : "";
          },
          onCell: sharedOnCell,
        },
        {
          dataIndex: "quantity",
          title: t("Soni"),
          width: 60,
          align: "center",
          onCell: sharedOnCell,
        },
        {
          dataIndex: "totalStandardDiscount",
          title: t("Jami standart foyda"),
          width: 150,
          align: "center",
          render: (value) => {
            return value ? numberSpacing(value) + " $" : "";
          },
          onCell: sharedOnCell,
        },
      ],
    },
    {
      title: "Extra",
      align: "center",
      children: [
        {
          dataIndex: "extraDiscount",
          title: t("Extra foyda"),
          align: "center",
          width: 100,
          render: (value) => {
            return value ? numberSpacing(value) + " $" : "";
          },
          onCell: sharedOnCell,
        },
        {
          dataIndex: "quantity",
          title: t("Soni"),
          width: 60,
          className: "text-nowrap",
          align: "center",
          onCell: sharedOnCell,
        },
        {
          dataIndex: "totalExtraDiscount",
          title: t("Jami extra foyda"),
          width: 150,
          align: "center",
          render: (value) => {
            return value ? numberSpacing(value) + " $" : "";
          },
          onCell: sharedOnCell,
        },
      ],
    },
    {
      title: "Extra va standart",
      align: "center",
      children: [
        {
          dataIndex: "totalDiscount",
          title: t("Umumiy foyda"),
          align: "center",
          width: 150,
          render: (value) => {
            return value ? numberSpacing(value) + " $" : "";
          },
          onCell: sharedOnCell,
        },
      ],
    },
    {
      title: "Harid",
      align: "center",
      children: [
        {
          dataIndex: "totalDiscountedPrice",
          title: t("Jami hariddan foyda"),
          width: 130,
          align: "center",
          render: (value) => {
            return value ? numberSpacing(value) + " $" : "";
          },
          onCell: sharedOnCell,
        },
        {
          dataIndex: "totalPurchasePrice",
          title: t("Jami harid narxi"),
          width: 120,
          align: "center",
          render: (value) => {
            return value ? numberSpacing(value) + " $" : "";
          },
          onCell: sharedOnCell,
        },
      ],
    },
    {
      dataIndex: "organizationCategory",
      title: t("Kategoriya"),
      width: 150,
      align: "center",
      onCell: sharedOnCell,
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["bonusReportMonthly", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<MonthlyBonusReportData>(
        "/productbonusbycategoryreport/getall",
        {
          params: {
            ...Object.fromEntries([...searchParams]),
            warehouseId: warehouseId,
          },
        }
      );
      return (
        data && [
          {
            ...data,
            indexId: data.organization,
            parentData: true,
            key: `1`,
            children: data.results.map((itemChild, indexChild) => ({
              ...itemChild,
              indexId: indexChild + 1,
              key: `${100}${indexChild + 1}`,
            })),
          },
        ]
      );
    },
    enabled: true,
  });
  useEffect(() => {
    dispatch(setTopTitle(t("common.purchase.purchases.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <div>
        <MainHeaderCard
          onRefresh={refetch}
          filter={{
            isFilter: false,
            customFilter: (
              <div className="flex gap-6">
                <div className="max-w-[270px] w-[270px]">
                  <StartEndDateFilter />
                </div>
                 <div className="max-w-[220px] w-[220px]">
                  <SupplierFilter />
                </div>
              </div>
            ),
          }}
        />
      </div>
      <MainCard className="rounded-lg relative">
        <ConfigProvider
          theme={{
            components: {
              Table: {
                headerBg: "#0373b3",
                borderColor: "#979fab",
                cellPaddingBlock: 5,
                lineHeight: 1.2,
                headerColor: "#fff",
              },
            },
          }}
        >
          <Table
            columns={tableColumnLabels}
            bordered
            virtual
            expandable={{ defaultExpandedRowKeys: ["1"] }}
            loading={isLoading || isFetching}
            dataSource={data ? data : []}
            scroll={{ y: height - 280 }}
            pagination={false}
            summary={(pageData) => {
              let totalStandardDiscountAll = 0;
              let totalExtraDiscountAll = 0;
              let totalDiscountAll = 0;
              let totalDiscountedPriceAll = 0;
              let totalSoldPriceAll = 0;

              pageData.forEach(
                ({
                  totalStandardDiscount,
                  totalExtraDiscount,
                  totalDiscount,
                  totalDiscountedPrice,
                  totalPurchasePrice,
                }) => {
                  totalStandardDiscountAll += totalStandardDiscount;
                  totalExtraDiscountAll += totalExtraDiscount;
                  totalDiscountAll += totalDiscount;
                  totalDiscountedPriceAll += totalDiscountedPrice;
                  totalSoldPriceAll += totalPurchasePrice;
                }
              );

              return (
                <Table.Summary fixed>
                  <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold">
                    <Table.Summary.Cell colSpan={5} index={0}>
                      {t("common.table.header.total")}
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={2}>
                      <span>{numberSpacing(totalStandardDiscountAll)} $</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell
                      colSpan={2}
                      index={4}
                    ></Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={3}>
                      <span>{numberSpacing(totalExtraDiscountAll)} $</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={1}>
                      <span>{numberSpacing(totalDiscountAll)} $</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={1}>
                      <span>{numberSpacing(totalDiscountedPriceAll)} $</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={1}>
                      <span>{numberSpacing(totalSoldPriceAll)} $</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell
                      colSpan={3}
                      index={4}
                    ></Table.Summary.Cell>
                  </Table.Summary.Row>
                </Table.Summary>
              );
            }}
          />
        </ConfigProvider>
      </MainCard>
    </div>
  );
}
