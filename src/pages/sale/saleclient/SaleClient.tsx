import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import useAxios from "@/hooks/useAxios";
import { SaleData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router-dom";
import DateUpdateModal from "./components/DateUpdateModal";
import LineClampCell from "@/components/tables/components/LineClampCell";
interface SaleQueryProps {
  results: SaleData[];
}
const SaleClient = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<SaleData | null>(null);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<SaleData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "docNumber",
      title: t("common.table.header.documentNumber"),
      width: 120,
      align: "center",
      render(value, record) {
        return <Link to={`view/${record.id}`}>{value}</Link>;
      },
    },
    {
      dataIndex: "storeClient",
      title: t("Mijoz"),
      align: "start",
      minWidth: 200,
      width: 200,
      render: (val) => <LineClampCell text={val} />,
    },
    {
      dataIndex: "sellingPrice",
      title: t("Sotuv narxi"),
      align: "center",
      width: 140,
      render(value) {
        return numberSpacing(value) + " UZS";
      },
    },
    {
      dataIndex: "soldPrice",
      title: t("Sotilgan narxi"),
      align: "center",
      width: 140,
      render(value) {
        return numberSpacing(value) + " UZS";
      },
    },
    {
      dataIndex: "sum",
      title: t("Jami to'lov"),
      align: "center",
      width: 140,
      render(value) {
        return numberSpacing(value) + " UZS";
      },
    },
    {
      dataIndex: "docDate",
      title: t("common.table.header.date"),
      align: "center",
      width: 130,
      render(value, record) {
        return (
          <span
            className="text-gray-600 !cursor-pointer"
            onClick={() => {
              setOpen(!open);
              setEditData(record);
            }}
          >
            {customDate(value)}
          </span>
        );
      },
    },
    {
      dataIndex: "storeEmployee",
      title: t("Sotuvchi"),
      align: "center",
      width: 200,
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
    queryKey: ["saleClientQuery", searchParams.toString(), warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<SaleQueryProps>(`sale/getall`, {
        params: {
          ...Object.fromEntries(new URLSearchParams(searchParams)),
          warehouseId: warehouseId,
        },
      });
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
    dispatch(setTopTitle(t("common.sale.saleClient.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <div>
        <MainHeaderCard
          add={{ permission: "SALE_CREATE" }}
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
          summary={(pageData) => {
            let totalSoldPrice = 0;
            let totalSellPrice = 0;
            let totalAllPrice = 0;

            pageData.forEach(({ sum, soldPrice, sellingPrice }) => {
              totalAllPrice += sum;
              totalSoldPrice += soldPrice;
              totalSellPrice += sellingPrice;
            });

            return (
              <Table.Summary fixed>
                <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold">
                  <Table.Summary.Cell colSpan={3} index={0}>
                    {t("common.table.header.total")}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={2}>
                    <span>{numberSpacing(totalSellPrice)} UZS</span>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={3}>
                    <span>{numberSpacing(totalSoldPrice)} UZS</span>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={1}>
                    <span>{numberSpacing(totalAllPrice)} UZS</span>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell
                    colSpan={3}
                    index={4}
                  ></Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </MainCard>
      <DateUpdateModal
        open={open}
        setOpen={setOpen}
        refetch={refetch}
        editData={editData}
        setEditData={setEditData}
      />
    </div>
  );
};

export default SaleClient;
