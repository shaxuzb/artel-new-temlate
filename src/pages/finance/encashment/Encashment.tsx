import ActionColumn from "@/components/actions/ActionColumns";
import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import useAxios from "@/hooks/useAxios";
import { AuthToken, FinancialData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  customDate,
  customEncashmentStatus,
  numberSpacing,
} from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
export interface PaymentTransactionQueryProps {
  results: FinancialData[];
}
const Encashment = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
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
      width: 200,
      render(_, record) {
        return record.farm ? record.farm : record.cashbox;
      },
    },
    {
      dataIndex: "encashmentDate",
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
      width: 100,
      render: (value, record) => {
        return numberSpacing(value) + (record.currencyId === 1 ? " UZS" : " $");
      },
      align: "center",
    },
    {
      dataIndex: "statusId",
      align: "center",
      title: t("common.table.header.status"),
      width: 150,
      render: (val) => customEncashmentStatus(val),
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
    queryKey: ["incashmentGetAll", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `/encashment/getall`,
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
          indexId: index + 1,
          key: item.id,
        }))
      );
    },
    enabled: true,
  });
  const hasActions =
    user?.user.permissions.includes("ENCASHMENT_UPDATE") ||
    user?.user.permissions.includes("ENCASHMENT_ACCEPT") ||
    user?.user.permissions.includes("ENCASHMENT_DELETE");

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
              deletePath="encashment"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                acceptIncashCode:
                  record.statusId === 3 ? "" : "ENCASHMENT_ACCEPT",
                deleteCode: "ENCASHMENT_DELETE",
                editCode: "ENCASHMENT_UPDATE",
              }}
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  useEffect(() => {
    dispatch(setTopTitle(t("common.finance.encashment.title")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <div>
        <MainHeaderCard
          onRefresh={refetch}
          add={{
            isModal: false,
            permission: "ENCASHMENT_CREATE",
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
      <MainCard className="rounded-lg relative">
        <Table
          columns={columns}
          loading={isLoading || isFetching}
          dataSource={data}
          scroll={{ y: "calc(100vh - 270px)" }}
          pagination={{
            style: { padding: "0 16px" },
            defaultPageSize: 50,
            showTotal: (total) => `Jami ${total} ta`,

            showSizeChanger: true,
            position: ["bottomRight"],
            pageSizeOptions: ["10", "20", "50", "100", "300"],
          }}
        />
      </MainCard>
    </Fragment>
  );
};

export default Encashment;
