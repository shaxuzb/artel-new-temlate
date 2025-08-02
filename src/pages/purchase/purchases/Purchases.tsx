import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import SupplierFilter from "@/components/filters/filterfields/SupplierFilter";
import useAxios from "@/hooks/useAxios";
import { ProductIncomeData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router-dom";
interface ProductIncomeQueryProps {
  results: ProductIncomeData[];
}
const Purchases = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const dispatch = useAppDispatch();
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
      width: 150,
      render(value, record) {
        return <Link to={`shop/${record.id}`}>{value}</Link>;
      },
    },
    {
      dataIndex: "counterParty",
      title: t("common.table.header.supplierName"),
      width: 150,
    },
    {
      dataIndex: "docDate",
      title: t("common.table.header.date"),
      align: "center",
      width: 150,
      render(value) {
        return <span className="text-gray-600">{customDate(value)}</span>;
      },
    },
    {
      dataIndex: "totalPrice",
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
      align: "center",
      render(value, record) {
        return (
          <Tag color={record.stateId === 1 ? "green" : "red"}>{value}</Tag>
        );
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["PurchaseProducts", searchParams.toString(), warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<ProductIncomeQueryProps>(
        `/purchase/getall`,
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
    dispatch(setTopTitle(t("common.purchase.purchases.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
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
          dataSource={data}
          scroll={{ y: "calc(100vh - 270px)", x: "max-content" }}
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

            pageData.forEach(({ totalPrice }) => {
              totalAllPrice += totalPrice;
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
                    colSpan={1}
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

export default Purchases;
