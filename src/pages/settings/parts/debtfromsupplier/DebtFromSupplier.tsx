import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AuthToken, DebtFromSupplierData } from "@/interface/interface";
import ActionColumn from "@/components/actions/ActionColumns";
import DebtFromSupplierAddEditModal from "./DebtFromSupplierAddEditModal";
import { customDate, numberSpacing } from "@/utils/utils";
import { setTopTitle } from "@/store/features/navbarTitleSlice";

interface DebtFromSupplierQueryProps {
  results: DebtFromSupplierData[];
}
const DebtFromSupplier = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const [bankAddModal, setBankAddModal] = useState(false);
  const [editData, setEditData] = useState<DebtFromSupplierData | null>(null);
  const [filter, setFilter] = useState(false);
  const axios = useAxios();
  const tableColumnLabels: TableColumnType<DebtFromSupplierData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "counterParty",
      title: t("Yetkazib beruvchi"),
      width: 200,
    },
    {
      dataIndex: "remainderAmount",
      align: "center",
      title: t("Balans"),
      width: 200,
      render: (val, record) => {
        return numberSpacing(val) + (record.currencyId === 1 ? " $" : " UZS");
      },
    },
    {
      dataIndex: "createdDate",
      title: t("common.table.header.description"),
      width: 200,
      render: (value) => {
        return customDate(value);
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["debtfromcounterparty", warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<DebtFromSupplierQueryProps>(
        `/debtfromcounterparty/getall`,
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
          key: index + 1,
        }))
      );
    },
    enabled: true,
  });
  const hasActions = user?.user.permissions.includes(
    "DEBTFROMCOUNTERPARTY_UPDATE"
  );

  const columns: TableColumnType<DebtFromSupplierData>[] = hasActions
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
                editCode: "DEBTFROMCOUNTERPARTY_UPDATE",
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
          permission: "DEBTFROMCOUNTERPARTY_CREATE",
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
      <DebtFromSupplierAddEditModal
        refetch={refetch}
        open={bankAddModal}
        setOpen={setBankAddModal}
        editData={editData}
        setEditData={setEditData}
      />
    </div>
  );
};

export default DebtFromSupplier;
