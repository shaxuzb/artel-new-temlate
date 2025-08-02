import ActionColumn from "@/components/actions/ActionColumns";
import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import SupplierFilter from "@/components/filters/filterfields/SupplierFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import { AuthToken, FinancialData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
interface PaymentTransactionQueryProps {
  results: FinancialData[];
  count: number;
}
const PaymentSupplier = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const axiosPrivate = useAxios();
  const [searchParams, setSearchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<FinancialData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "bank",
      title: t("common.table.header.farmAndCashboxName"),
      width: 200,
      render(_, record) {
        return record.bank ? record.bank : record.cashbox;
      },
    },
    {
      dataIndex: "counterParty",
      align: "center",
      title: t("common.table.header.supplierName"),
      width: 200,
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
      width: 150,
      align: "center",
      render: (value, record) => {
        return numberSpacing(value) + (record.currencyId === 1 ? " UZS" : " $");
      },
    },
    {
      dataIndex: "paymentSystemType",
      align: "center",
      title: t("common.table.header.paymentType"),
      width: 200,
    },
    {
      dataIndex: "operationType",
      align: "center",
      title: t("common.table.header.expenseType"),
      width: 130,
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
    queryKey: ["supplierPayment", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<PaymentTransactionQueryProps>(
        `/counterpartytransaction/getall`,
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

  const hasActions =
    user?.user.permissions.includes("COUNTER_PARTY_TRANSACTION_UPDATE") ||
    user?.user.permissions.includes("COUNTER_PARTY_TRANSACTION_DELETE");

  const columns: TableColumnType<FinancialData>[] = hasActions
    ? [
        ...tableColumnLabels,
        {
          dataIndex: "actions",
          title: t("common.table.header.action"),
          align: "center",
          fixed: "right",
          width: 100,
          render: (_, record) => (
            <ActionColumn
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                deleteCode: "COUNTER_PARTY_TRANSACTION_DELETE",
                editCode: "COUNTER_PARTY_TRANSACTION_UPDATE",
              }}
              deletePath="counterpartytransaction"
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  useEffect(() => {
    dispatch(setTopTitle(t("common.finance.paymentSupplier.title")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <div>
        <MainHeaderCard
          onRefresh={refetch}
          add={{
            isModal: false,
            permission: "COUNTER_PARTY_TRANSACTION_CREATE",
          }}
          filter={{
            customFilter: (
              <div className="flex gap-4">
                <div className="max-w-[270px] w-[270px]">
                  <StartEndDateFilter />
                </div>
                <div className="max-w-[200px] w-[200px]">
                  <SupplierFilter clear={true} />
                </div>
              </div>
            ),
            isFilter: false,
          }}
        />
      </div>
      <MainCard className="rounded-lg relative">
        <Table
          columns={columns}
          loading={isLoading || isFetching}
          dataSource={
            data
              ? data.results.map((item, index) => ({
                  ...item,
                  indexId:
                    index +
                    ((Number(searchParams.get("pageToken")) - 1) *
                      Number(searchParams.get("pageSize")) +
                      1),
                  key: item.id,
                }))
              : []
          }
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
    </Fragment>
  );
};

export default PaymentSupplier;
