import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router-dom";
interface clientDebtData {
  balance: number;
  clientBalanceId: number;
  id: number;
  name: string;
  state: string;
  stateId: number;
}
interface PaymentTransactionQueryProps {
  results: clientDebtData[];
  totalCredit: number;
  totalDebt: number;
}
const ClientDebt = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<clientDebtData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 60,
    },
    {
      dataIndex: "fullName",
      title: t("Mijoz"),
      width: 200,
      render(_, record) {
        return record.id ? (
          <Link to={`/main/report/reports?clientId=${record.clientBalanceId}`}>
            <LineClampCell text={record.name} />
          </Link>
        ) : (
          <LineClampCell text={record.name} />
        );
      },
    },
    {
      dataIndex: "balance",
      align: "center",
      title: t("Kredit"),
      width: 150,
      showSorterTooltip: false,
      sorter: (a, b) => b.balance - a.balance,
      defaultSortOrder: "descend",
      className: "text-[#db1414]",
      sortDirections: ["descend"],
      render: (value) => {
        return value < 0 ? numberSpacing(value) + " UZS" : "";
      },
    },
    {
      dataIndex: "balance",
      align: "center",
      title: t("Debt"),
      width: 150,
      sorter: (a, b) => a.balance - b.balance,
      showSorterTooltip: false,
      render: (value) => {
        return value > 0 ? numberSpacing(value) + " UZS" : "";
      },
      sortDirections: ["descend"],
    },
    {
      dataIndex: "state",
      title: t("common.table.header.status"),
      width: 100,
      align: "center",
      render(value, record) {
        return (
          <Tag color={record.stateId === 1 ? "green" : "red"}>{value}</Tag>
        );
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["clientDebt", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `client/getcreditdebtall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
          },
        }
      );
      return data && data;
    },
    enabled: true,
  });

  useEffect(() => {
    dispatch(setTopTitle(t("common.finance.paymentClient.title")));
  }, [dispatch, t]);
  return (
    <Fragment>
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
              </div>
            ),
          }}
        />
      </div>
      <MainCard className="rounded-lg relative">
        <Table
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data?.results.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: item.id,
          }))}
          scroll={{ y: "calc(100vh - 310px)" }}
          pagination={false}
          virtual
           summary={() => {

            return (
              <Table.Summary fixed>
                <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold !rounded-4xl">
                  <Table.Summary.Cell colSpan={2} index={0}>
                    {t("common.table.header.total")}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center !text-[red]" index={1}>
                    <span>{data?.totalCredit ? numberSpacing(data?.totalCredit)+"  UZS":"0"}</span>
                  </Table.Summary.Cell>
                        <Table.Summary.Cell className="text-center" index={2}>
                    <span>{numberSpacing(data?.totalDebt ?? 0)} UZS</span>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell
                    colSpan={1}
                    className="text-center"
                    index={3}
                  ></Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </MainCard>
    </Fragment>
  );
};

export default ClientDebt;
