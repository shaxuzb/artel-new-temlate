import { ProductAcceptedData } from "@/interface/interface";
import { Table, TableColumnType } from "antd";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import SelectProducts from "./SelectProducts";
interface ProdcutAcceptTableProps {
  data: ProductAcceptedData[];
  setData: React.Dispatch<React.SetStateAction<ProductAcceptedData[]>>;
}
const NonSerialTable: FC<ProdcutAcceptTableProps> = (props) => {
  const { data, setData } = props;
  const { t } = useTranslation();

  const tableColumnLabels: TableColumnType<ProductAcceptedData>[] = [
    { dataIndex: "indexId", title: t("common.table.header.id"), width: 100 },
    {
      dataIndex: "name",
      title: t("common.table.header.productName"),
      minWidth: 200,
      width: 300,
    },
    {
      dataIndex: "price",
      title: t("common.table.header.price"),
      align: "center",
      width: 200,
      render(value, record) {
        return value * (record.quantity ?? 1) + " $";
      },
    },
    {
      dataIndex: "quantity",
      title: t("Miqdori"),
      align: "center",
      width: 150,
    },
    {
      dataIndex: "statusId",
      title: t("common.table.header.status"),
      align: "center",
      width: 150,
      render(_, record) {
        return (
          <SelectProducts record={record} setTableData={setData} />
          //   <Select
          //     loading={isLoading || isFetching}
          //     className="!w-full"
          //     value={record.productId}
          //     allowClear
          //     onClear={() => {
          //       setData((prev) =>
          //         prev.map((item) =>
          //           item.name === record.name
          //             ? { ...item, productId: null }
          //             : item
          //         )
          //       );
          //     }}
          //     onSelect={(e) => {
          //       setData((prev) =>
          //         prev.map((item) =>
          //           item.name === record.name
          //             ? { ...item, productId: e }
          //             : item
          //         )
          //       );
          //     }}
          //     options={productTypes?.map((item) => ({
          //       value: item.id,
          //       label: item.name,
          //     }))}
          //   />
        );
      },
    },
  ];
  return (
    <>
      <Table
        columns={tableColumnLabels}
        dataSource={data.map((item, index) => ({
          ...item,
          indexId: index + 1,
          key: item.id,
        }))}
        scroll={{
          y: "calc(100vh - 360px)",
          x: "max-content",
        }}
        pagination={false}
      />
    </>
  );
};

export default NonSerialTable;
