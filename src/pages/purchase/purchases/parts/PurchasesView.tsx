import MainCard from "@/components/cards/MainCard";
import useAxios from "@/hooks/useAxios";
import {
  PurchaseChildTableData,
  PurchaseTableData,
} from "@/interface/interface";
import { customDate, customProductStatus, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Spin, Table, TableColumnType } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MdOutlineMenu } from "react-icons/md";
import { useParams } from "react-router-dom";
import PurchaseProductSerialView from "../components/PurchaseProductSerialView";

const PurchasesView = () => {
  const axiosPrivate = useAxios();
  const params = useParams();
  const { t } = useTranslation();
  const [itemData, setItemData] = useState<any | null>(null);

  const tableColumnLabels: TableColumnType<PurchaseChildTableData>[] = [
    {
      dataIndex: "id",
      title: "CH",
      width: 70,
      render(_, record) {
        return (
          <Button
            icon={<MdOutlineMenu />}
            type="primary"
            style={{
              borderRadius: "50%",
              backgroundColor: "ActiveBorder",
              boxShadow: "none",
            }}
            onClick={() => {
              setItemData(record);
            }}
          />
        );
      },
    },
    {
      dataIndex: "name",
      title: t("common.table.header.productName"),
      minWidth: 400,
    },
    {
      dataIndex: "sapCode",
      title: t("common.table.header.sapCode"),
      width: 200,
    },
    {
      dataIndex: "quantity",
      title: t("common.table.header.quantity"),
      width: 100,
      align: "center",
    },
    {
      dataIndex: "price",
      title: t("common.table.header.price"),
      align: "center",
      width: 200,
      render(value) {
        return value + " $";
      },
    },
  ];

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["documentViewOrder", params.id],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<PurchaseTableData>(
        `/purchase/getallpurchaseproduct/${params.id}`
      );
      return data && data;
    },
    enabled: !!params.id,
  });
  return (
    <Spin spinning={isFetching || isLoading}>
      <MainCard className="p-3">
        <div>
          <div>
            <header>
              <h2 className="text-xl text-color-base">Kirim varag'i</h2>
            </header>
            <div className="mt-3 flex flex-col gap-2">
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Buyurtma raqami:
                </span>
                <span className="description-value text-color-base">
                  {data?.docNumber}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Sana:
                </span>
                <span className="description-value text-color-base">
                  {customDate(data?.docDate)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="description-label text-word-secondary">
                  Holati:
                </span>
                <span className="description-value text-color-base">
                  {customProductStatus(data?.statusId ?? 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </MainCard>
      <div className="mt-5">
        <Table
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data?.purchaseProducts.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: item.id,
          }))}
          scroll={{ y: "calc(100vh - 330px)", x: "max-content" }}
          pagination={false}
          summary={(pageData) => {
            let totalAllPrice = 0;
            let totalCount = 0;

            pageData.forEach(({ price, quantity }) => {
              totalAllPrice += price;
              totalCount += quantity;
            });

            return (
              <Table.Summary fixed>
                <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold">
                  <Table.Summary.Cell colSpan={3} index={0}>
                    {t("common.table.header.total")}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={2}>
                    {totalCount}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={1}>
                    <span>{numberSpacing(totalAllPrice)} $</span>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </div>
      {itemData && (
        <PurchaseProductSerialView
          open={!!itemData}
          onClose={() => setItemData(null)}
          item={itemData && itemData}
        />
      )}
    </Spin>
  );
};

export default PurchasesView;
