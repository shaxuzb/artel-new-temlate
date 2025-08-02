import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import {
  WarehouseProductData,
  WarehouseProductSerialData,
} from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Checkbox, Modal, Table, TableColumnType } from "antd";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
interface WarehouseProductSerialViewProps {
  open: boolean;
  onClose: () => void;
  item: WarehouseProductData;
}
interface WarehouseProductSerialQueryProps {
  results: WarehouseProductSerialData[];
}
const WarehouseProductSerialView: FC<WarehouseProductSerialViewProps> = (
  props
) => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const { item, open, onClose } = props;
  const axiosPrivate = useAxios();
  const tableColumnLabels: TableColumnType<WarehouseProductSerialData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      width: 50,
      align: "center",
    },
    {
      dataIndex: "serialNumber",
      title: t("common.table.header.serialNumber"),
    },
    {
      dataIndex: "markingNumber",
      title: t("common.table.header.markerNumber"),
      render: (val) => <LineClampCell text={val} />,
    },
    {
      dataIndex: "hasDocument",
      title: t("Hujjat"),
      width: 100,
      align: "center",
      render: (_, record) => (
        <div>
          <Checkbox
            checked={record.hasDocument}
            onChange={() => handleChangeDocument(record)}
          />
        </div>
      ),
    },
  ];
  const handleClose = () => {
    onClose();
  };
  const handleChangeDocument = async (item: WarehouseProductSerialData) => {
    await axiosPrivate.put(
      `producttable/sethasnotdocument?productTableId=${
        item.id
      }&hasDocument=${!item.hasDocument}`
    );
      refetch();
  };
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["WarehouseProductSerialView", item.id],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<WarehouseProductSerialQueryProps>(
        `/warehouse/getallproductserialnumber?productId=${item.id}`,
        {
          params: {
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
  return (
    <Modal
      open={open}
      title={item.productType}
      onCancel={handleClose}
      width={700}
      modalRender={(modal) => <motion.div>{modal}</motion.div>}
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

export default WarehouseProductSerialView;
