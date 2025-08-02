import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import { ClientData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customPhoneNumber, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router-dom";
interface PaymentTransactionQueryProps {
  results: ClientData[];
  count: number;
}
const PaymentClient = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const axios = useAxios();
  const [searchParams, setSearchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<ClientData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "name",
      title: t("Mijoz"),
      minWidth: 300,
      render(_, record) {
        return record.id ? (
          <Link to={`${record.id}/${record.name}`}>
            <LineClampCell text={record.name} />
          </Link>
        ) : (
          <LineClampCell text={record.name} />
        );
      },
    },
    {
      dataIndex: "balance",
      align: "center",
      title: t("Balans"),
      width: 170,
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {numberSpacing(value) + " $"}
          </span>
        );
      },
    },
    {
      dataIndex: "category",
      align: "center",
      title: t("Kategoriya"),
      width: 170,
    },
    {
      dataIndex: "phoneNumber",
      align: "center",
      className: "text-word-secondary",
      title: t("Tel raqami"),
      width: 170,
      render: (val) => {
        return customPhoneNumber(val);
      },
    },
    {
      dataIndex: "address",
      align: "center",
      title: t("Manzili"),
      minWidth: 170,
    },
    {
      dataIndex: "state",
      title: t("common.table.header.status"),
      width: 130,
      align: "center",
      render(value, record) {
        return (
          <Tag color={record.stateId === 1 ? "green" : "red"}>{value}</Tag>
        );
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["clientTransaction", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `/client/getall`,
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
    dispatch(setTopTitle(t("common.finance.paymentClient.title")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <div>
        <MainHeaderCard
          onRefresh={refetch}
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
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data?.results
            .filter((item) => item.stateId === 1)
            .map((item, index) => ({
              ...item,
              indexId: index + 1,
              key: item.id,
            }))}
          scroll={{ y: "calc(100vh - 310px)", x: "max-content" }}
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
    </Fragment>
  );
};

export default PaymentClient;
