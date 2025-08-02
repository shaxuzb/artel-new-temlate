import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import DirectorAddEditModal from "./DirectorAddEditModal";
import { AuthToken, DirectorData } from "@/interface/interface";
import ActionColumn from "@/components/actions/ActionColumns";
import { setTopTitle } from "@/store/features/navbarTitleSlice";

interface DirectorDataQueryProps {
  results: DirectorData[];
}
const Director = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const { t } = useTranslation();
  const [staffAddModal, setStaffAddModal] = useState(false);
  const [editData, setEditData] = useState<DirectorData | null>(null);
  const [filter, setFilter] = useState(false);
  const axios = useAxios();

  const tableColumnLabels: TableColumnType<DirectorData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 70,
    },
    {
      dataIndex: "fullName",
      title: t("To'liq ismi"),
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
    queryKey: ["director"],
    queryFn: async () => {
      const { data } = await axios.get<DirectorDataQueryProps>(
        `/director/getall`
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
    user?.user.permissions.includes("DIRECTOR_UPDATE") ||
    user?.user.permissions.includes("DIRECTOR_DELETE");

  const columns: TableColumnType<DirectorData>[] = hasActions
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
              deletePath="director"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                deleteCode: "DIRECTOR_DELETE",
                editCode: "DIRECTOR_UPDATE",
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
    dispatch(setTopTitle(t("common.settings.director.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <MainHeaderCard
        onRefresh={refetch}
        add={{
          isModal: true,
          permission: "DIRECTOR_CREATE",
          onOpenModal: () => setStaffAddModal(!staffAddModal),
        }}
        filter={{
          isFilter: true,
          onOpenFilter: () => setFilter(!filter),
        }}
      />
      <MainCard className="rounded-lg relative p-3">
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
      <DirectorAddEditModal
        refetch={refetch}
        open={staffAddModal}
        setOpen={setStaffAddModal}
        editData={editData}
        setEditData={setEditData}
      />
    </div>
  );
};

export default Director;
