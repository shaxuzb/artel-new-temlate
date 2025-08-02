import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { DatePicker, Drawer, Select, Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AuthToken, BankData } from "@/interface/interface";
import ActionColumn from "@/components/actions/ActionColumns";
import CashboxAddEditModal from "./CashboxAddEditModal";
import { customDate } from "@/utils/utils";
import { setTopTitle } from "@/store/features/navbarTitleSlice";

interface BankDataQueryProps {
  results: BankData[];
}
const Cashbox = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const [cashboxAddModal, setCashboxAddModal] = useState(false);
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
      const { data } = await axios.get<BankDataQueryProps>(`/cashbox/getall`, {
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
    user?.user.permissions.includes("CASHBOX_UPDATE") ||
    user?.user.permissions.includes("CASHBOX_DELETE");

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
              deletePath="cashbox"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                deleteCode: "CASHBOX_DELETE",
                editCode: "CASHBOX_UPDATE",
              }}
              editModal={{
                isModal: true,
                setEditData: setEditData,
                setOpenEditModal: setCashboxAddModal,
              }}
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.cashbox.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <MainHeaderCard
        onRefresh={refetch}
        add={{
          isModal: true,
          permission: "CASHBOX_CREATE",
          onOpenModal: () => setCashboxAddModal(!cashboxAddModal),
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
      <Drawer
        title="Filter"
        open={filter}
        onClose={() => setFilter(!filter)}
        placement="left"
        width={360}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="datepicker">Sanani tanlang</label>
            <DatePicker.RangePicker name="datepicker" />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="paymentType">To'lov turini tanlang</label>
            <Select
              placeholder="To'lov turini tanlang"
              className="w-full"
              options={[
                { value: "1", label: "Naqd" },
                { value: "2", label: "O'tkazma" },
                { value: "3", label: "karta" },
                { value: "4", label: "Bank" },
              ]}
            ></Select>
          </div>
        </div>
      </Drawer>
      <CashboxAddEditModal
        refetch={refetch}
        open={cashboxAddModal}
        setOpen={setCashboxAddModal}
        editData={editData}
        setEditData={setEditData}
      />
    </div>
  );
};

export default Cashbox;
