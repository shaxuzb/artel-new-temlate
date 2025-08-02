import useAxios from "@/hooks/useAxios";
import {
  WarehouseProductSerialData,
} from "@/interface/interface";
import { useQuery } from "@tanstack/react-query";
import { Modal, Table, TableColumnType } from "antd";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
interface WarehouseProductSerialViewProps {
  open: boolean;
  onClose: () => void;
  item: any;
}
interface WarehouseProductSerialQueryProps {
  results: WarehouseProductSerialData[];
}
const PurchaseProductSerialView: FC<WarehouseProductSerialViewProps> = (
  props
) => {
  const { t } = useTranslation();
  const { item, open, onClose } = props;
  const axiosPrivate = useAxios();
  const params = useParams();
  const tableColumnLabels: TableColumnType<WarehouseProductSerialData>[] = [
    {
      dataIndex: "id",
      title: t("common.table.header.id"),
      width: 70,
    },
    {
      dataIndex: "serialNumber",
      title: t("common.table.header.serialNumber"),
    },
    {
      dataIndex: "markingNumber",
      title: t("common.table.header.markerNumber"),
    },
  ];
  const handleClose = () => {
    onClose();
  };
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["WarehouseProductSerialView", item.id],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<WarehouseProductSerialQueryProps>(
        `/purchase/getallpurchaseproducttable/${params.id}?productId=${item.productId}`
      );
      return data && data.results;
    },
    enabled: true,
  });
  return (
    <Modal
      open={open}
      title={item.productType}
      onCancel={handleClose}
      width={700}
      footer={false}
    >
      <div>
        <Table
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data}
          pagination={false}
          scroll={{ y: "calc(100vh - 300px)", x: "max-content" }}
        />
      </div>
    </Modal>
  );
};

export default PurchaseProductSerialView;
