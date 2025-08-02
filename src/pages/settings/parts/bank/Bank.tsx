import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AuthToken, BankData } from "@/interface/interface";
import ActionColumn from "@/components/actions/ActionColumns";
import BankAddEditModal from "./BankAddEditModal";
import { customDate } from "@/utils/utils";
import { setTopTitle } from "@/store/features/navbarTitleSlice";

interface BankDataQueryProps {
  results: BankData[];
}
const Bank = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const [bankAddModal, setBankAddModal] = useState(false);
  const [editData, setEditData] = useState<BankData | null>(null);
  const [filter, setFilter] = useState(false);
  const axios = useAxios();
  const tableColumnLabels: TableColumnType<BankData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 70,
    },
    {
      dataIndex: "name",
      title: t("Nomi"),
      width: 200,
    },
    {
      dataIndex: "createdDate",
      title: t("common.table.header.description"),
      width: 200,
      render: (value) => {
        return customDate(value);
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
    queryKey: ["banks", warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<BankDataQueryProps>(`/bank/getall`, {
        params: {
          warehouseId: warehouseId,
        },
      });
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
    user?.user.permissions.includes("BANK_UPDATE") ||
    user?.user.permissions.includes("BANK_DELETE");

  const columns: TableColumnType<BankData>[] = hasActions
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
              deletePath="bank"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                deleteCode: "BANK_DELETE",
                editCode: "BANK_UPDATE",
              }}
              editModal={{
                isModal: true,
                setEditData: setEditData,
                setOpenEditModal: setBankAddModal,
              }}
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.role.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <MainHeaderCard
        onRefresh={refetch}
        add={{
          isModal: true,
          permission: "BANK_CREATE",
          onOpenModal: () => setBankAddModal(!bankAddModal),
        }}
        filter={{
          isFilter: true,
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
      <BankAddEditModal
        refetch={refetch}
        open={bankAddModal}
        setOpen={setBankAddModal}
        editData={editData}
        setEditData={setEditData}
      />
    </div>
  );
};

export default Bank;
