import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Switch, Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ClientAddModal from "./ClientAddModal";
import { AuthToken, ClientData } from "@/interface/interface";
import ActionColumn from "@/components/actions/ActionColumns";
import LineClampCell from "@/components/tables/components/LineClampCell";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useSearchParams } from "react-router-dom";

interface ClientDataQueryProps {
  results: ClientData[];
  count: number;
}
const Client = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const [staffAddModal, setStaffAddModal] = useState(false);
  const [editData, setEditData] = useState<ClientData | null>(null);
  const [filter, setFilter] = useState(false);
  const axios = useAxios();
  const [searchParams, setSearchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<ClientData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 70,
    },
    {
      dataIndex: "fullName",
      title: t("To'liq ismi"),
      minWidth: 200,
      width: 300,
      render: (value) => <LineClampCell text={value} />,
    },
    {
      dataIndex: "organization",
      title: t("Tashkilot"),
      width: 200,
      align: "center",
    },
    {
      dataIndex: "phoneNumber",
      title: t("common.table.header.description"),
      width: 200,
      align: "center",
    },
    {
      dataIndex: "isPossibleBorrow",
      title: t("Qarzga berish"),
      width: 200,
      align: "center",
      render: (value) => {
        return <Switch checked={value} />;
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
    queryKey: ["clientGetAll", warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<ClientDataQueryProps>(`/client/getall`, {
        params: {
          warehouseId: warehouseId,
        },
      });
      return data && data;
    },
    enabled: true,
  });
  const hasActions =
    user?.user.permissions.includes("CLIENT_UPDATE") ||
    user?.user.permissions.includes("CLIENT_DELETE");

  const columns: TableColumnType<ClientData>[] = hasActions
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
                deleteCode: "CLIENT_DELETE",
                editCode: "CLIENT_UPDATE",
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
    dispatch(setTopTitle(t("Mijozlar")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <MainHeaderCard
        onRefresh={refetch}
        add={{
          isModal: true,
          permission: "CLIENT_CREATE",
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
          dataSource={data?.results.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: item.id,
          }))}
          scroll={{ y: "calc(100vh - 270px)" }}
          pagination={{
            total: data?.count,
            ...(searchParams.get("pageToken") && {
              current: Number(searchParams.get("pageToken")),
            }),
            ...(searchParams.get("pageSize") && {
              pageSize: Number(searchParams.get("pageSize")),
            }),
            style: { padding: "0 16px" },
            defaultPageSize: 50,
            showTotal: (total) => `Jami ${total} ta`,

            onChange(page, pageSize) {
              searchParams.set("pageToken", page.toString());
              searchParams.set("pageSize", pageSize.toString());
              setSearchParams(searchParams, { replace: true });
            },
            showSizeChanger: true,
            position: ["bottomRight"],
            pageSizeOptions: ["10", "20", "50", "100", "300"],
          }}
        />
      </MainCard>
      <ClientAddModal
        refetch={refetch}
        open={staffAddModal}
        setOpen={setStaffAddModal}
        editData={editData}
        setEditData={setEditData}
      />
    </div>
  );
};

export default Client;
