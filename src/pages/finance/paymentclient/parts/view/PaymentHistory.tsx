import MainCard from "@/components/cards/MainCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import { FinancialData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import dayjs from "dayjs";
import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useSearchParams } from "react-router-dom";
interface PaymentTransactionQueryProps {
  results: FinancialData[];
}
const PaymentHistory = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const axios = useAxios();
  const params = useParams();
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<FinancialData>[] = [
    {
      dataIndex: "id",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "bank",
      title: t("common.table.header.farmAndCashboxName"),
      width: 150,
      render(_, record) {
        return (
          <LineClampCell text={record.bank ? record.bank : record.cashbox} />
        );
      },
    },
    {
      dataIndex: "client",
      title: t("Mijoz"),
      width: 200,
      minWidth: 200,
    },
    {
      dataIndex: "paymentDate",
      align: "center",
      title: t("common.table.header.paymentDate"),
      width: 150,
      render: (value) => {
        return dayjs(value).format("YYYY-MM-DD HH:mm");
      },
    },
    {
      dataIndex: "amount",
      title: t("common.table.header.quantity"),
      width: 100,
      align: "center",
      className: "text-nowrap",
      render: (value, record) => {
        return numberSpacing(value) + (record.currencyId === 1 ? " UZS" : " $");
      },
    },
    {
      dataIndex: "paymentSystemType",
      align: "center",
      title: t("common.table.header.paymentType"),
      width: 150,
    },
    {
      dataIndex: "description",
      align: "center",
      title: t("common.table.header.description"),
      width: 150,
      render: (value) => <LineClampCell text={value ?? "-"} />,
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
  const { data, isLoading, isFetching } = useQuery({
    queryKey: [
      "clientTransactionHistory",
      warehouseId,
      searchParams.toString(),
    ],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `/commontransaction/getall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
            clientId: params.id,
            transactionScopeId: 2,
          },
        }
      );
      return (
        data &&
        data.results.map((item, index) => ({
          ...item,
          indexId: index + 1,
          key: item.id,
        }))
      );
    },
    enabled: true,
  });

  return (
    <Fragment>
      <MainCard className="rounded-lg relative mt-5">
        <div className="p-3">
          <div className="max-w-[270px] w-[270px]">
            <StartEndDateFilter />
          </div>
        </div>
        <Table
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data}
          scroll={{ y: "calc(100vh - 330px)" }}
          pagination={false}
          summary={(pageData) => {
            let totalAllPrice = 0;

            pageData.forEach(({ amount }) => {
              totalAllPrice += amount;
            });

            return (
              <Table.Summary fixed>
                <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold">
                  <Table.Summary.Cell colSpan={4} index={0}>
                    {t("common.table.header.total")}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={1}>
                    <span className="text-nowrap">
                      {numberSpacing(totalAllPrice)} UZS
                    </span>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell
                    colSpan={3}
                    index={2}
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

export default PaymentHistory;
