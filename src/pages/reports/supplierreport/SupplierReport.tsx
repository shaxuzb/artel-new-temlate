import DownloadButton from "@/components/actions/DownloadButton";
import MainCard from "@/components/cards/MainCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import SupplierFilter from "@/components/filters/filterfields/SupplierFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import {
  SupplierReportChildData,
  SupplierReportData,
} from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import {
  Button,
  ConfigProvider,
  Divider,
  Spin,
  Table,
  TableColumnsType,
} from "antd";
import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { MdDownload } from "react-icons/md";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "use-debounce";
const SupplierReport = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const [debouncedParams] = useDebounce(searchParams.toString(), 500);
  const tableColumnLabels: TableColumnsType<SupplierReportChildData> = [
    {
      dataIndex: "indexId",
      title: t("T/R"),
      width: 50,
      align: "center",
    },
    {
      dataIndex: "transactionDate",
      title: t("Sana"),
      width: 150,
      align: "center",
      render: (value) => {
        return customDate(value);
      },
    },
    {
      dataIndex: "incomeSumUsd",
      title: t("Mahsulot summasi"),
      width: 150,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " $" : "";
      },
    },
    {
      dataIndex: "expenseSumUzs",
      title: t("To'lov (so'mda)"),
      width: 150,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " UZS" : "";
      },
    },
    {
      dataIndex: "expenseSumUsd",
      title: t("To'lov (valyutada)"),
      width: 150,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " $" : "";
      },
    },
    {
      dataIndex: "exchangeRate",
      title: t("Kurs"),
      width: 150,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " UZS" : "";
      },
    },
    {
      dataIndex: "farmName",
      title: t("Yuridik shaxs"),
      width: 150,
      align: "center",
    },
     {
      dataIndex: "paymentSystemType",
      title: t("To'lov turi"),
      width: 150,
      align: "center",
    },
    {
      dataIndex: "description",
      title: t("Ma'lumot"),
      width: 200,
      align: "center",
      render: (value) => <LineClampCell text={value} />,
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["suppliyerReport", warehouseId, debouncedParams],
    queryFn: async () => {
      const { data } = await axios.get<SupplierReportData>(
        `/counterpartysettlementreport/getall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
          },
        }
      );
      return (
        data && {
          ...data,
          secondTable: data.secondTable.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: `${index + 100}${index + 1}`,
          })),
        }
      );
    },
    enabled: false,
  });
  useEffect(() => {
    setLoading(true);

    if (warehouseId && debouncedParams) {
      refetch().finally(() => setLoading(false));
    }
  }, [debouncedParams, warehouseId]);
  useEffect(() => {
    dispatch(setTopTitle(t("common.report.supplier.title")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <div>
        <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
          <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-between items-center overflow-scroll scrollbar-hide">
            <div className="flex gap-3">
              <div className="w-[300px]">
                <StartEndDateFilter />
              </div>
              <div className="w-[300px]">
                <SupplierFilter clear={false} getFirst={true} />
              </div>
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
             <DownloadButton
              permission="SETTLEMENT_REPORT_COUNTER_PARTY_DOWNLOAD"
              path={"counterpartysettlementreport/downloadexcel"}
              fileName="Yetkazib beruvchi hisobot"
              icon={<MdDownload fontSize={22} />}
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
      <Spin
        spinning={isLoading || isFetching || loading}
        className="!max-w-[400px]"
      >
        <MainCard className="rounded-none rounded-tl-lg rounded-tr-lg relative p-3 max-w-[400px]">
          <div className="">
            <div className="flex gap-3">
              <div className="flex gap-1 justify-between items-center w-full">
                <span className="text-lg text-color-base">
                  {t("Kiruvchi saldo:")}
                </span>
                <span
                  className={`font-semibold text-base text-color-base ${
                    (data?.beforeBalance ?? 0) < 0 && "text-red"
                  }`}
                >
                  {numberSpacing(Math.abs(data?.beforeBalance ?? 0))} $
                </span>
              </div>
            </div>
            <Divider className="!my-2" />
            <div className="flex gap-3">
              <div className="flex gap-1 justify-between items-center w-full">
                <span className="text-lg text-color-base">
                  {t("Kirim summa:")}
                </span>
                <span
                  className={`font-semibold text-base text-color-base ${
                    (data?.incomeSum ?? 0) < 0 && "text-red"
                  }`}
                >
                  {numberSpacing(Math.abs(data?.incomeSum ?? 0))} $
                </span>
              </div>
            </div>
            <Divider className="!my-2" />
            <div className="flex gap-3">
              <div className="flex gap-1 justify-between items-center w-full">
                <span className="text-lg text-color-base">
                  {t("Chiqim summa:")}
                </span>
                <span
                  className={`font-semibold text-base text-color-base ${
                    (data?.expenseSum ?? 0) < 0 && "text-red"
                  }`}
                >
                  {numberSpacing(Math.abs(data?.expenseSum ?? 0))} $
                </span>
              </div>
            </div>
            <Divider className="!my-2" />
            <div className="flex gap-3">
              <div className="flex gap-1 justify-between items-center w-full">
                <span className="text-lg text-color-base">
                  {t("Chiquvchi saldo:")}
                </span>
                <span
                  className={`font-semibold text-base text-color-base ${
                    (data?.afterBalance ?? 0) < 0 && "!text-[#e70202]"
                  }`}
                >
                  {numberSpacing(Math.abs(data?.afterBalance ?? 0))} $
                </span>
              </div>
            </div>
          </div>
        </MainCard>
      </Spin>
      <MainCard className="rounded-lg relative">
        <ConfigProvider
          theme={{
            components: {
              Table: {
                headerBg: "#0373b3",
                cellPaddingBlock: 5,
                headerColor: "#fff",
                headerBorderRadius: 0,
                borderColor: "#979fab"
              },
            },
          }}
        >
          <Table
            columns={tableColumnLabels}
            bordered
            loading={isLoading || isFetching || loading}
            dataSource={data?.secondTable || []}
            scroll={{ y: "calc(100vh - 260px)", x: "100%" }}
            pagination={false}
            summary={(pageData) => {
              let totalExpensePriceUzs = 0;
              let totalExpensePriceUsd = 0;
              let totalProductPrice = 0;

              pageData.forEach(
                ({ incomeSumUsd, expenseSumUsd, expenseSumUzs }) => {
                  totalProductPrice += incomeSumUsd ?? 0;
                  totalExpensePriceUzs += expenseSumUzs ?? 0;
                  totalExpensePriceUsd += expenseSumUsd ?? 0;
                }
              );

              return (
                <Table.Summary fixed>
                  <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold">
                    <Table.Summary.Cell colSpan={2} index={0}>
                      {t("common.table.header.total")}
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={2}>
                      <span>{numberSpacing(totalProductPrice)} $</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={3}>
                      <span>{numberSpacing(totalExpensePriceUzs)} UZS</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={1}>
                      <span>{numberSpacing(totalExpensePriceUsd)} $</span>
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
    </Fragment>
  );
};

export default SupplierReport;
