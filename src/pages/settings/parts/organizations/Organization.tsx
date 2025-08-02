import ActionColumn from "@/components/actions/ActionColumns";
import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { AuthToken } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { DatePicker, Drawer, Select, Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
interface OrganizationData {
  id: number;
  shortName: string;
  fullName: string;
  inn: string;
  regionId: number;
  region: string;
  districtId: number;
  district: string;
  address: string;
  phoneNumber: string;
  director: string;
  stateId: number;
  state: string;
  createdDate: string;
}
interface OrganizationQueryProps {
  results: OrganizationData[];
}
const Organization = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const { t } = useTranslation();
  const [filter, setFilter] = useState(false);
  const axios = useAxios();

  const tableColumnLabels: TableColumnType<OrganizationData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 70,
    },
    {
      dataIndex: "fullName",
      title: t("To'liq nomi"),
      width: 200,
    },
    {
      dataIndex: "director",
      title: t("Direktor"),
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
      title: t("Manzil"),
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
    queryKey: ["organization"],
    queryFn: async () => {
      const { data } = await axios.get<OrganizationQueryProps>(
        `/organization/getall`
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
    user?.user.permissions.includes("ORGANIZATION_UPDATE") ||
    user?.user.permissions.includes("ORGANIZATION_DELETE");

  const columns: TableColumnType<OrganizationData>[] = hasActions
    ? [
        ...tableColumnLabels,
        {
          dataIndex: "actions",
          title: t("common.table.header.action"),
          align: "center",
          width: 100,
          render: (_, record) => (
            <ActionColumn
              deletePath="organization"
              record={record}
              permissions={user?.user.permissions || []}
              permissionsCode={{
                deleteCode: "ORGANIZATION_DELETE",
                editCode: "ORGANIZATION_UPDATE",
              }}
              refetch={refetch}
            />
          ),
        },
      ]
    : tableColumnLabels;
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.organization.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <MainHeaderCard
        onRefresh={refetch}
        add={{
          isModal: false,
          permission: "ORGANIZATION_CREATE",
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
    </div>
  );
};

export default Organization;
