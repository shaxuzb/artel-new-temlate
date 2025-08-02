import useAxios from "@/hooks/useAxios";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { DatePicker, Drawer, Select, Table, TableColumnType } from "antd";
import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AuthToken, BalanceData } from "@/interface/interface";
import ActionColumn from "@/components/actions/ActionColumns";
import { numberSpacing } from "@/utils/utils";
import SupplierBankEditModal from "../../components/SupplierBankEditModal";
import { setTopTitle } from "@/store/features/navbarTitleSlice";

interface BalanceQueryProps {
  results: BalanceData[];
}
const ClientDefaultBalance = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const [firmAddModal, setFirmAddModal] = useState(false);
  const [editData, setEditData] = useState<BalanceData | null>(null);
  const [filter, setFilter] = useState(false);
  const axios = useAxios();

  const tableColumnLabels: TableColumnType<BalanceData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 70,
    },
    {
      dataIndex: "fullName",
      title: t("Mijoz"),
      width: 200,
    },
    {
      dataIndex: "remainderBalance",
      title: t("Boshlang'ich balans debt"),
      width: 160,
      align: "center",
      render: (value, record) => {
        return value >= 0
          ? numberSpacing(value) + ` ${record.currencyId === 1 ? "UZS" : "$"}`
          : null;
      },
    },
    {
      dataIndex: "remainderBalance",
      title: t("Boshlang'ich balans kredit"),
      width: 160,
      align: "center",
      render: (value, record) => {
        return (
          <span className="!text-[#e70202]">
            {value < 0
              ? numberSpacing(value) +
                ` ${record.currencyId === 1 ? "UZS" : "$"}`
              : null}
          </span>
        );
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["ClientBalance", warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<BalanceQueryProps>(
        `/balanceinfo/getallclientsinfo`,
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
  const hasActions = user?.user.permissions.includes(
    "REMAINDER_BALANCE_UPDATE"
  );

  const columns: TableColumnType<BalanceData>[] = hasActions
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
              deletePath="firm"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                editCode: "REMAINDER_BALANCE_UPDATE",
              }}
              editModal={{
                isModal: true,
                setEditData: setEditData,
                setOpenEditModal: setFirmAddModal,
              }}
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.defaultBalance.firm.title")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <Table
        columns={columns}
        loading={isLoading || isFetching}
        dataSource={data}
        scroll={{ y: "calc(100vh - 200px)" }}
        pagination={false}
      />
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
      <SupplierBankEditModal
        refetch={refetch}
        path="balanceinfo/setclientremainderbalance"
        open={firmAddModal}
        setOpen={setFirmAddModal}
        editData={editData}
        isCurrency={true}
        setEditData={setEditData}
      />
    </Fragment>
  );
};

export default ClientDefaultBalance;
