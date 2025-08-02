import ActionColumn from "@/components/actions/ActionColumns";
import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import { AuthToken, FinancialData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag, Tooltip } from "antd";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
interface PaymentTransactionQueryProps {
  results: FinancialData[];
  count: number;
}
const Expense = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const axios = useAxios();
  const dispatch = useAppDispatch();
  const tableColumnLabels: TableColumnType<FinancialData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "farm",
      title: t("common.table.header.farmAndCashboxName"),
      width: 250,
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
      render(_, record) {
        return (
          <Tooltip
            styles={{ root: { pointerEvents: "none" } }}
            title={record.client?.includes("\n") ? record.client : null}
          >
            <span>{record.client ?? "-"}</span>
          </Tooltip>
        );
      },
    },
    {
      dataIndex: "paymentDate",
      align: "center",
      title: t("common.table.header.paymentDate"),
      width: 150,
      render: (value) => {
        return customDate(value);
      },
    },
    {
      dataIndex: "amount",
      title: t("common.table.header.quantity"),
      width: 170,
      align: "center",
      render: (_, record) => {
        return (
          numberSpacing(record.amount) +
          ` ${record.currencyId === 1 ? "UZS" : "$"}`
        );
      },
    },
    {
      dataIndex: "paymentSystemType",
      align: "center",
      title: t("common.table.header.paymentType"),
      width: 150,
    },
    {
      dataIndex: "transactionType",
      align: "center",
      title: t("common.table.header.expenseType"),
      width: 200,
      render: (value) => <LineClampCell text={value} />,
    },
    {
      dataIndex: "description",
      align: "center",
      title: t("common.table.header.description"),
      width: 150,
      render: (value) => <LineClampCell text={value} />,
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
    queryKey: ["expensePayment", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `/commontransaction/getall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            operationTypeId: 2,
            transactionScopeId:1,
            warehouseId: warehouseId,
          },
        }
      );
      return data && data;
    },
    enabled: true,
  });
  const hasActions =
    user?.user.permissions.includes("TRANSACTION_UPDATE") ||
    user?.user.permissions.includes("TRANSACTION_DELETE");

  const columns: TableColumnType<FinancialData>[] = hasActions
    ? [
        ...tableColumnLabels,
        {
          dataIndex: "actions",
          title: t("common.table.header.action"),
          align: "center",
          width: 100,
          fixed: "right",
          render: (_, record) => (
            <ActionColumn
              deletePath="transaction"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                deleteCode: "TRANSACTION_DELETE",
                editCode: "TRANSACTION_UPDATE",
              }}
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  useEffect(() => {
    dispatch(setTopTitle(t("common.finance.expense.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <div>
        <MainHeaderCard
          onRefresh={refetch}
          add={{
            isModal: false,
            permission: "TRANSACTION_CREATE",
          }}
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
      <MainCard className="rounded-lg bg-white relative">
        <Table
          columns={columns}
          loading={isLoading || isFetching}
          dataSource={data?.results.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: item.id,
          }))}
          scroll={{ y: "calc(100vh - 270px)" }}
          pagination={{
            total: data?.count,
            ...(searchParams.get("pageToken") && {
              current: Number(searchParams.get("pageToken")),
            }),
            ...(searchParams.get("pageSize") && {
              pageSize: Number(searchParams.get("pageSize")),
            }),
            style: { padding: "0 16px" },
            defaultPageSize: 50,
            showTotal: (total) => `Jami ${total} ta`,

            onChange(page, pageSize) {
              searchParams.set("pageToken", page.toString());
              searchParams.set("pageSize", pageSize.toString());
              setSearchParams(searchParams, { replace: true });
            },
            showSizeChanger: true,
            position: ["bottomRight"],
            pageSizeOptions: ["10", "20", "50", "100", "300"],
          }}
        />
      </MainCard>
    </div>
  );
};

export default Expense;
