import ActionColumn from "@/components/actions/ActionColumns";
import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import useAxios from "@/hooks/useAxios";
import { AuthToken, MonthlyBonusData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { MdCategory } from "react-icons/md";
import { Link, useSearchParams } from "react-router-dom";
import ModalCategoryBonus from "./parts/ModalCategoryBonus";
interface MonthlyBonusQueryProps {
  results: MonthlyBonusData[];
}
const MonthlyBonus = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const dispatch = useAppDispatch();
  const [modal, setModal] = useState(false);
  const [modalData, setModalData] = useState<MonthlyBonusData | null>(null);
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<MonthlyBonusData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "bonusName",
      title: t("common.table.header.documentNumber"),
      width: 150,
      render(value, record) {
        return <Link to={`${record.id}`}>{value}</Link>;
      },
    },
    {
      dataIndex: "startDate",
      title: t("Boshlanish sana"),
      align: "center",
      width: 150,
      render(value) {
        return <span className="text-gray-600">{customDate(value)}</span>;
      },
    },
    {
      dataIndex: "endDate",
      title: t("Tugash sana"),
      align: "center",
      width: 150,
      render(value) {
        return <span className="text-gray-600">{customDate(value)}</span>;
      },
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
  const hasActions = user?.user.permissions.includes("ROLE_VIEW");
  const columns: TableColumnType<MonthlyBonusData>[] = hasActions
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
              deletePath="income"
              record={record}
              customActions={[
                {
                  icon: <MdCategory />,
                  label: "Modal",
                  setOpenModal: () => setModal(true),
                  permissionCode: "ROLE_VIEW",
                  setData: () => setModalData(record),
                },
              ]}
              permissions={user?.user.permissions || []}
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["monthlyBonusReport", searchParams.toString(), warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<MonthlyBonusQueryProps>(
        `/productbonusbycategory/getall`,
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
  useEffect(() => {
    dispatch(setTopTitle(t("Oylik bonus")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <div>
        <MainHeaderCard
          onRefresh={refetch}
          add={{
            excel: "ROLE_VIEW",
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
          dataSource={
            data
              ? data?.results?.map((item, index) => ({
                  ...item,
                  indexId: index + 1,
                  key: item.id,
                }))
              : []
          }
          scroll={{ y: "calc(100vh - 290px)", x: "max-content" }}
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
      {modal && (
        <ModalCategoryBonus
          open={modal}
          setOpen={setModal}
          refetch={refetch}
          editData={modalData}
          setEditData={setModalData}
        />
      )}
    </div>
  );
};

export default MonthlyBonus;
