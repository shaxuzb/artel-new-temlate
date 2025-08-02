import ActionColumn from "@/components/actions/ActionColumns";
import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { AuthToken, SupplierData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
interface UserQueryProps {
  results: SupplierData[];
}
const Supplier = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const { t } = useTranslation();
  const [filter, setFilter] = useState(false);
  const axios = useAxios();

  const tableColumnLabels: TableColumnType<SupplierData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 70,
    },
    {
      dataIndex: "name",
      title: t("Nomi"),
      minWidth: 200,
      width: 200,
    },
    {
      dataIndex: "inn",
      title: t("INN"),
      width: 200,
    },
    {
      dataIndex: "phoneNumber",
      title: t("Tel nomer"),
      align: "center",
      className: "text-[#0000007a]",
      width: 200,
    },
    {
      dataIndex: "address",
      title: t("Manzili"),
      width: 200,
      align: "center",
    },
    {
      dataIndex: "currency",
      title: t("Valyuta"),
      width: 200,
      align: "center",
    },
    {
      dataIndex: "description",
      title: t("Ma'lumot"),
      width: 200,
      align: "center",
      render: (value) => {
        return value ? value : "-";
      },
    },
    {
      dataIndex: "state",
      title: t("common.table.header.status"),
      width: 200,
      align: "center",
      render(value, record) {
        return (
          <Tag color={record.stateId === 1 ? "green" : "red"}>{value}</Tag>
        );
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["counterparties"],
    queryFn: async () => {
      const { data } = await axios.get<UserQueryProps>(`/counterparty/getall`);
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
    user?.user.permissions.includes("COUNTERPARTY_UPDATE") ||
    user?.user.permissions.includes("COUNTERPARTY_DELETE");

  const columns: TableColumnType<SupplierData>[] = hasActions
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
              deletePath="counterparty"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                deleteCode: "COUNTERPARTY_DELETE",
                editCode: "COUNTERPARTY_UPDATE",
              }}
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.supplier.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <MainHeaderCard
        onRefresh={refetch}
        add={{
          isModal: false,
          permission: "COUNTERPARTY_CREATE",
        }}
        filter={{
          isFilter: false,
          onOpenFilter: () => setFilter(!filter),
        }}
      />
      <MainCard className="rounded-lg relative">
        <Table
          columns={columns}
          loading={isLoading || isFetching}
          dataSource={data}
          scroll={{ y: "calc(100vh - 270px)" }}
          pagination={{
            style: { padding: "0 16px" },
            defaultPageSize: 10,
            showTotal: (total) => `Jami ${total} ta`,

            showSizeChanger: true,
            position: ["bottomRight"],
            pageSizeOptions: ["10", "20", "50", "100", "300"],
          }}
        />
      </MainCard>
    </div>
  );
};

export default Supplier;
