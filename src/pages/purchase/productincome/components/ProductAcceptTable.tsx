import LineClampCell from "@/components/tables/components/LineClampCell";
import { AuthToken, ProductAcceptedData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { Button, Input, Space, Table, TableColumnType, Tag } from "antd";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";
import { IoCloseCircleOutline } from "react-icons/io5";
import ProductCreateModal from "./ProductCreateModal";
interface ProdcutAcceptTableProps {
  data: ProductAcceptedData[];
  onHandleScan: (barCode: string) => void;
  loading: boolean;
  acceptAll: () => void;
  accepting: boolean;
  sapCodes: any;
  sapCodeRefetch: () => void;
}
const ProdcutAcceptTable: FC<ProdcutAcceptTableProps> = (props) => {
  const {
    data,
    onHandleScan,
    loading,
    acceptAll,
    accepting,
    sapCodes,
    sapCodeRefetch,
  } = props;
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const [value, setValue] = useState("");
  const { t } = useTranslation();
  const [modal, setModal] = useState(false);
  const [modalData, setModalData] = useState<ProductAcceptedData | null>(null);
  const tableColumnLabels: TableColumnType<ProductAcceptedData>[] = [
    { dataIndex: "indexId", title: t("common.table.header.id"), width: 70 },
    {
      dataIndex: "name",
      title: t("common.table.header.productName"),
      width: 300,
      render: (value) => <LineClampCell text={value} />,
    },
    {
      dataIndex: "sapCode",
      title: t("common.table.header.sapCode"),
      align: "center",
      width: 200,
      render: (value, record) => {
        const found = sapCodes?.find(
          (item: any) => item.sapCode === record.sapCode
        );
        return found ? (
          value
        ) : (
          <Tag
            icon={<IoCloseCircleOutline className="-translate-y-[1px]" />}
            className="!flex items-center justify-center gap-1 leading-0 cursor-pointer"
            color="error"
            onClick={() => {
              setModal(!modal);
              setModalData(record);
            }}
          >
            {value}
          </Tag>
        );
      },
    },
    {
      dataIndex: "price",
      title: t("common.table.header.price"),
      align: "center",
      width: 100,
      render(value) {
        return value + " $";
      },
    },
    {
      dataIndex: "markingNumber",
      title: t("common.table.header.markerNumber"),
      align: "center",
      width: 150,
      render: (value) => <LineClampCell text={value} />,
    },
    {
      dataIndex: "serialNumber",
      align: "center",
      title: t("common.table.header.serialNumber"),
      minWidth: 200,
      width: 250,
    },
    {
      dataIndex: "statusId",
      title: t("common.table.header.status"),
      align: "center",
      width: 150,
      render(value) {
        return (
          <Tag color={value === 1 ? "red" : "green"}>
            {value === 1 ? "Qabul qilinmagan" : "Qabul qilindi"}
          </Tag>
        );
      },
    },
  ];
  const handleChange = (e: any) => {
    setValue(e.target.value);
  };
  const onSearch = () => {
    onHandleScan(value);
    setValue("");
  };
  return (
    <>
      <Table
        columns={tableColumnLabels}
        loading={loading}
        dataSource={data.map((item, index) => ({
          ...item,
          indexId: index,
          key: item.id,
        }))}
        scroll={{
          y: "calc(100vh - 360px)",
          x: "max-content",
        }}
        pagination={false}
        footer={() => {
          return (
            <div className="flex justify-between">
              <div></div>
              <Space.Compact style={{ width: "400px" }}>
                <Input.Search
                  value={value}
                  placeholder="Qo'ldan kiritish"
                  onChange={handleChange}
                  onSearch={onSearch}
                  enterButton={"Saqlash"}
                />
              </Space.Compact>
              <div>
                {user?.user.permissions.includes("COMEPRODUCT_ACCEPT_ALL") && (
                  <Button
                    loading={accepting}
                    type="primary"
                    onClick={acceptAll}
                  >
                    Hammasini qabul qilish
                  </Button>
                )}
              </div>
            </div>
          );
        }}
      />
      {modal && (
        <ProductCreateModal
          open={modal}
          setOpen={setModal}
          editData={modalData}
          setEditData={setModalData}
          refetch={sapCodeRefetch}
        />
      )}
    </>
  );
};

export default ProdcutAcceptTable;
