import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AuthToken, SaleBonusData } from "@/interface/interface";
import ActionColumn from "@/components/actions/ActionColumns";
import SaleBonusAddEditModal from "./SaleBonusAddEditModal";
import { customDate, numberSpacing } from "@/utils/utils";
import { setTopTitle } from "@/store/features/navbarTitleSlice";

interface SaleBonusDataQueryProps {
  results: SaleBonusData[];
}
const SaleBonus = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const [staffAddModal, setStaffAddModal] = useState(false);
  const [editData, setEditData] = useState<SaleBonusData | null>(null);
  const [filter, setFilter] = useState(false);
  const axios = useAxios();

  const tableColumnLabels: TableColumnType<SaleBonusData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 70,
    },
    {
      dataIndex: "organization",
      title: t("Tashkilot"),
      minWidth: 200,
      width: 300,
     
    },
       {
          dataIndex: "startDate",
          title: t("Boshlanish sanasi"),
          width: 200,
          align: "center",
          render: (value) => {
            return customDate(value);
          },
        },
           {
              dataIndex: "endDate",
              title: t("Tugash sanasi"),
              width: 200,
              align: "center",
              render: (value) => {
                return customDate(value);
              },
            },
    {
      dataIndex: "directorBonus",
      title: t("Direktor bonusi"),
      width: 150,
      align: "center",
      render: (value) => {
        return numberSpacing(value) + " %";
      },
    },
     {
      dataIndex: "managerBonus",
      title: t("Menejer bonusi"),
      width: 150,
      align: "center",
      render: (value) => {
        return numberSpacing(value) + " %";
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
    queryKey: ["salebonusforemployee", warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<SaleBonusDataQueryProps>(
        `/salebonusforemployee/getall`,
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
    user?.user.permissions.includes("SALE_BONUS_FOR_EMPLOYEE_UPDATE") ||
    user?.user.permissions.includes("SALE_BONUS_FOR_EMPLOYEE_DELETE");

  const columns: TableColumnType<SaleBonusData>[] = hasActions
    ? [
        ...tableColumnLabels,
        {
          dataIndex: "actions",
          title: t("common.table.header.action"),
          align: "center",
          width: 100,
          render: (_, record) => (
            <ActionColumn
              deletePath="salebonusforemployee"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                deleteCode: "SALE_BONUS_FOR_EMPLOYEE_DELETE",
                editCode: "SALE_BONUS_FOR_EMPLOYEE_UPDATE",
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
          permission: "SALE_BONUS_FOR_EMPLOYEE_CREATE",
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
      <SaleBonusAddEditModal
        refetch={refetch}
        open={staffAddModal}
        setOpen={setStaffAddModal}
        editData={editData}
        setEditData={setEditData}
      />
    </div>
  );
};

export default SaleBonus;
