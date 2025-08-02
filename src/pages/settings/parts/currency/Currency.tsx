import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { DatePicker, Drawer, Select, Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AuthToken, CurrencyData } from "@/interface/interface";
import ActionColumn from "@/components/actions/ActionColumns";
import CurrencyAddEditModal from "./CurrencyAddEditModal";
import { customDate, numberSpacing } from "@/utils/utils";
import { setTopTitle } from "@/store/features/navbarTitleSlice";

interface CurrencyDataQueryProps {
  results: CurrencyData[];
}
const Currency = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const [staffAddModal, setStaffAddModal] = useState(false);
  const [editData, setEditData] = useState<CurrencyData | null>(null);
  const [filter, setFilter] = useState(false);
  const axios = useAxios();

  const tableColumnLabels: TableColumnType<CurrencyData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 70,
    },
    {
      dataIndex: "exchangeRate",
      title: t("Kurs narxi"),
      minWidth: 200,
      width: 300,
      render: (value) => {
        return numberSpacing(value) + " UZS";
      },
    },
    {
      dataIndex: "rateDate",
      title: t("Sana"),
      width: 200,
      align: "center",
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
    queryKey: ["currencyExchangeRate", warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<CurrencyDataQueryProps>(
        `/currencyexchangerate/getall`,
        {
          params: {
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
    user?.user.permissions.includes("CURENNCYEXCHANGE_UPDATE") ||
    user?.user.permissions.includes("CURENNCYEXCHANGE_DELETE");

  const columns: TableColumnType<CurrencyData>[] = hasActions
    ? [
        ...tableColumnLabels,
        {
          dataIndex: "actions",
          title: t("common.table.header.action"),
          align: "center",
          width: 100,
          render: (_, record) => (
            <ActionColumn
              deletePath="client"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                deleteCode: "CURENNCYEXCHANGE_DELETE",
                editCode: "CURENNCYEXCHANGE_UPDATE",
              }}
              editModal={{
                isModal: true,
                setEditData: setEditData,
                setOpenEditModal: setStaffAddModal,
              }}
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.currency.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <MainHeaderCard
        onRefresh={refetch}
        add={{
          isModal: true,
          permission: "CURENNCYEXCHANGE_CREATE",
          onOpenModal: () => setStaffAddModal(!staffAddModal),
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
      <CurrencyAddEditModal
        refetch={refetch}
        open={staffAddModal}
        setOpen={setStaffAddModal}
        editData={editData}
        setEditData={setEditData}
      />
    </div>
  );
};

export default Currency;
