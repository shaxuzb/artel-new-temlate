import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import SupplierFilter from "@/components/filters/filterfields/SupplierFilter";
import useAxios from "@/hooks/useAxios";
import { AuthToken, ProductIncomeData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate, customProductStatus, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router-dom";
export interface ProductIncomeQueryProps {
  results: ProductIncomeData[];
}
const ProductIncome = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<ProductIncomeData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "docNumber",
      title: t("common.table.header.documentNumber"),
      width: 130,
      align: "center",
      render(value, record) {
        return user?.user.permissions.includes("WARE_HOUSE_PRODUCT_IMPORT") ? (
          <Link
            to={
              record.statusId === 3 ? `view/${record.id}` : `shop/${record.id}`
            }
          >
            {value}
          </Link>
        ) : (
          value
        );
      },
    },
    {
      dataIndex: "docSaleNumber",
      title: t("common.table.header.orderNumber"),
      width: 150,
      align: "center",
    },
    {
      dataIndex: "docDate",
      title: t("common.table.header.date"),
      align: "center",
      width:150,
      render(value) {
        return <span className="text-gray-600">{customDate(value)}</span>;
      },
    },
    {
      dataIndex: "price",
      title: t("common.table.header.totalPrice"),
      align: "center",
      width: 200,
      render(value) {
        return numberSpacing(value) + " $";
      },
    },
    {
      dataIndex: "state",
      title: t("common.table.header.status"),
      width: 100,
      render(value, record) {
        return (
          <Tag color={record.stateId === 1 ? "green" : "red"}>{value}</Tag>
        );
      },
    },
    {
      dataIndex: "statusId",
      title: t("Mahsulot holati"),
      align: "center",
      width: 140,
      render: (value) => customProductStatus(value),
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["comeProduct", searchParams.toString(), warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<ProductIncomeQueryProps>(
        `/comeproduct/getall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
            statusId: 45,
          },
        }
      );
      return (
        data &&
        data.results.map((item, index) => ({ ...item, indexId: index + 1 }))
      );
    },
    enabled: true,
  });
  useEffect(() => {
    dispatch(setTopTitle(t("common.purchase.productIncome.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <div>
        <MainHeaderCard
          onRefresh={refetch}
          add={{
            excel: "COMEPRODUCT_CREATE",
          }}
          filter={{
            isFilter: false,
            customFilter: (
              <div className="flex gap-6">
                <div className="max-w-[270px] w-[270px]">
                  <StartEndDateFilter />
                </div>
                <div className="max-w-[200px] w-[200px]">
                  <SupplierFilter />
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
          dataSource={data?.map((item) => ({
            ...item,
            key: item.id,
          }))}
          scroll={{ y: "calc(100vh - 300px)", x: "max-content" }}
          pagination={{
            style: { padding: "0 16px" },
            defaultPageSize: 50,
            showTotal: (total) => `Jami ${total} ta`,
            showSizeChanger: true,
            position: ["bottomRight"],
            pageSizeOptions: ["10", "20", "50", "100", "300"],
          }}
          summary={(pageData) => {
            let totalAllPrice = 0;

            pageData.forEach(({ price }) => {
              totalAllPrice += price;
            });

            return (
              <Table.Summary fixed>
                <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold !rounded-4xl">
                  <Table.Summary.Cell colSpan={4} index={0}>
                    {t("common.table.header.total")}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={2}>
                    <span>{numberSpacing(totalAllPrice)} $</span>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell
                    colSpan={2}
                    className="text-center"
                    index={1}
                  ></Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </MainCard>
    </div>
  );
};

export default ProductIncome;
