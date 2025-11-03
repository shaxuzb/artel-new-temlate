import { ProductTypeChildrenData } from "@/interface/interface";
import { Button, ConfigProvider, Table, TableColumnType, Tag } from "antd";
import { FieldProps, FormikProps } from "formik";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";
import { MdDelete, MdEdit } from "react-icons/md";
import AddProductTypeModal from "./AddProductTypeModal";
import LineClampCell from "@/components/tables/components/LineClampCell";
import CategoryChangeModal from "./CategoryChangeModal";
interface ProductTypeTableProps {
  tableData: ProductTypeChildrenData[];
  formik?: FormikProps<FieldProps> | any;
  fieldName?: string;
  openEditModal?: boolean;
  setOpenEditModal?: React.Dispatch<React.SetStateAction<boolean>>;
}

const ProductTypeTable: FC<ProductTypeTableProps> = (props) => {
  const { tableData, formik, fieldName, openEditModal, setOpenEditModal } =
    props;
  const { t } = useTranslation();
  const [editItem, setEditItem] = useState<ProductTypeChildrenData>();
  const [editCategoryItem, setEditCategoryItem] = useState<ProductTypeChildrenData | null>(null);
  const tableColumnLabels: TableColumnType<ProductTypeChildrenData>[] = [
    { dataIndex: "idIndex", title: t("common.table.header.id"), width: 70 },
    {
      dataIndex: "name",
      title: t("common.table.header.productName"),
      width: 300,
      minWidth: 200,
      render: (value) => <LineClampCell text={value} />,
    },
    {
      dataIndex: "description",
      title: t("Ma'lumot"),
      width: 200,
    },
    {
      dataIndex: "sapCode",
      title: t("common.table.header.sapCode"),
      align: "center",
      width: 150,
    },
    {
      dataIndex: "productCategory",
      title: t("Kategoriya"),
      align: "center",
      width: 150,
      onCell: (record) => {
        return {
          onClick: () => {
            if (record.new) {
              alert(
                "Saqlanmangan mahsulotni kategoriyasini o'zgartirish mumkun emas"
              );
            } else {
              setEditCategoryItem(record);
            }
          },
          className: "cursor-pointer",
        };
      },
    },
    {
      dataIndex: "stateId",
      title: t("common.table.header.status"),
      width: 100,
      align: "center",
      render(value, record) {
        return (
          <Tag color={record.new ? "blue" : value === 1 ? "green" : "red"}>
            {record.new ? "Yangi" : value === 1 ? "Faol" : "Deaktiv"}
          </Tag>
        );
      },
    },
    {
      dataIndex: "actions",
      title: t("common.table.header.action"),
      width: 100,
      align: "center",
      render(_, record) {
        return (
          <div>
            <Button
              onClick={() => {
                setOpenEditModal?.(true);
                setEditItem(record);
              }}
              type="text"
              icon={<MdEdit className="!text-blue-800" />}
            />
            <Button
              onClick={() => handleDelete(record)}
              type="text"
              icon={<MdDelete className="!text-red-800" />}
            />
          </div>
        );
      },
    },
  ];

  const handleDelete = (itemDelete: ProductTypeChildrenData) => {
    let filtered;
    if (itemDelete.new && itemDelete.new) {
      filtered = tableData.filter(
        (item) => item.idIndex !== itemDelete.idIndex
      );
    } else {
      filtered = tableData.map((item) =>
        item.idIndex === itemDelete.idIndex
          ? { ...item, stateId: 2, state: "Deaktiv" }
          : item
      );
    }

    formik.setFieldValue(fieldName, filtered, true);
  };
  return (
    <ConfigProvider
      theme={{
        components: {
          Table: {
            cellPaddingBlock: 3,
          },
        },
      }}
    >
      <Table
        columns={tableColumnLabels}
        dataSource={tableData
          .sort((a, b) => (b.idIndex ?? 0) - (a.idIndex ?? 0))
          .map((item) => ({
            ...item,
            key: item.id,
          }))}
        scroll={{ y: "calc(100vh - 420px)", x: "max-content" }}
        pagination={false}
        className="mt-3"
      />
      {!!editCategoryItem && (
        <CategoryChangeModal
          open={!!editCategoryItem}
          setEditItem={setEditCategoryItem}
          editItem={editCategoryItem}
          formik={formik}
        />
      )}
      {openEditModal && (
        <AddProductTypeModal
          formik={formik}
          open={openEditModal}
          setOpen={setOpenEditModal}
          editItem={editItem}
          setEditItem={setEditItem}
        />
      )}
    </ConfigProvider>
  );
};

export default ProductTypeTable;
