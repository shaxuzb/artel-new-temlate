import MainCard from "@/components/cards/MainCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import TransactionTypeFilter from "@/components/filters/filterfields/TransactionTypeFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import {
  ExpenseTypeReportAmountByTypeData,
  ExpenseTypeReportExpensesData,
} from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, ConfigProvider, Table, TableColumnsType } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { useSearchParams } from "react-router-dom";
interface ExpenseTypeReportQuery {
  amountByType: ExpenseTypeReportAmountByTypeData[];
  expenses: ExpenseTypeReportExpensesData[];
}
const ExpenseTypeReport = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnsType<ExpenseTypeReportExpensesData> = [
    {
      dataIndex: "indexId",
      title: t("T/R"),
      width: 50,
      align: "center",
    },
    {
      dataIndex: "name",
      title: t("Nomi"),
      width: 250,
      align: "center",
      render: (value) => {
        return value;
      },
    },
    {
      dataIndex: "amountUzs",
      title: t("To'lov so'mda"),
      width: 200,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " UZS" : "";
      },
    },
    {
      dataIndex: "amountUsd",
      title: t("To'lov valyutada"),
      width: 150,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " $" : "";
      },
    },
    {
      dataIndex: "amountConverted",
      title: t("So'm valyutada"),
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
        return numberSpacing(value);
      },
    },
    {
      dataIndex: "paymentDate",
      title: t("Sana"),
      width: 150,
      align: "center",
      render: (value) => {
        return customDate(value);
      },
    },
    {
      dataIndex: "description",
      title: t("Ma'lumot"),
      minWidth: 200,
      width: 500,
      align: "center",
      render: (value) => <LineClampCell text={value} />,
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: [
      "expensesettlementreport",
      warehouseId,
      searchParams.toString(),
    ],
    queryFn: async () => {
      const { data } = await axios.get<ExpenseTypeReportQuery>(
        `/expensesettlementreport/getall`,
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
          expenses: data.expenses.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: `${index + 1}`,
          })),
          amountByType: data.amountByType.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: `${index + 1}`,
          })),
        }
      );
    },
    enabled: true,
  });
  useEffect(() => {
    dispatch(setTopTitle(t("Chiqim turi hisoboti")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <div>
        <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
          <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-between items-center">
            <div className="flex gap-3">
              <div className="w-[300px]">
                <StartEndDateFilter />
              </div>
              <div className="w-[300px]">
                <TransactionTypeFilter showReport={true} />
              </div>
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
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
                borderColor: "#979fab",
              },
            },
          }}
        >
          <Table
            columns={tableColumnLabels}
            bordered
            loading={isLoading || isFetching}
            dataSource={data?.expenses || []}
            scroll={{ y: "calc(100vh - 260px)", x: "100%" }}
            pagination={false}
            summary={() => {
              return (
                <Table.Summary fixed>
                  <Table.Summary.Row className="[&>td]:!py-2 [&>td]:font-semibold !rounded-4xl">
                    <Table.Summary.Cell
                      colSpan={8}
                      className="h-8 "
                      index={0}
                    ></Table.Summary.Cell>
                  </Table.Summary.Row>
                  {data?.amountByType
                    .sort((a, b) => b.amount - a.amount)
                    .map((item) => (
                      <Table.Summary.Row className="[&>td]:!py-2 [&>td]:font-semibold !rounded-4xl">
                        <Table.Summary.Cell colSpan={2} index={0}>
                          {item.expenseType}
                        </Table.Summary.Cell>
                        <Table.Summary.Cell colSpan={1} index={1}>
                          {numberSpacing(item.amount)} $
                        </Table.Summary.Cell>
                      </Table.Summary.Row>
                    ))}
                </Table.Summary>
              );
            }}
          />
        </ConfigProvider>
      </MainCard>
    </Fragment>
  );
};

export default ExpenseTypeReport;
