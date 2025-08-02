import MainCard from "@/components/cards/MainCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import useAxios from "@/hooks/useAxios";
import { AuthToken } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Table, TableColumnType, Tag } from "antd";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
interface ReassessmentData {
  description: string;
  docDate: string;
  docNumber: string;
  id: number;
  organization: string;
  warehouseId: number;
  state: string;
  stateId: number;
}
interface ReassessmentQueryProps {
  results: ReassessmentData[];
}
const Reassessment = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const navigate = useNavigate();
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<ReassessmentData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "docNumber",
      title: t("common.table.header.documentNumber"),
      width: 200,
      render(value, record) {
        return <Link to={`view/${record.id}`}>{value}</Link>;
      },
    },
    {
      dataIndex: "docDate",
      title: t("common.table.header.date"),
      align: "center",
      width: 200,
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
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["productrevaluation", searchParams.toString(), warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<ReassessmentQueryProps>(
        `productrevaluation/getall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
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
  useEffect(() => {
    dispatch(setTopTitle(t("common.sale.reassistement.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <div>
        <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
          <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-between items-center">
            <div>
              <div className="w-[300px]">
                <StartEndDateFilter />
              </div>
            </div>
            <div>
              {user?.user.permissions.includes(
                "PRODUCT_REVALUATION_CREATE"
              ) && (
                <Button
                  variant="filled"
                  type="default"
                  loading={isLoading || isFetching}
                  onClick={() => navigate("edit")}
                >
                  Narxni o'zgartirish
                </Button>
              )}
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
            <div>
              <Button
                className="!rounded-full"
                variant="link"
                type="text"
                loading={isLoading || isFetching}
                onClick={() => refetch()}
                icon={<BiRefresh fontSize={22} />}
              />
            </div>
          </MainCard>
        </div>
      </div>
      <MainCard className="rounded-lg relative">
        <Table
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data}
          scroll={{ y: `calc(100vh - 310px)`, x: "max-content" }}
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
    </div>
  );
};

export default Reassessment;
