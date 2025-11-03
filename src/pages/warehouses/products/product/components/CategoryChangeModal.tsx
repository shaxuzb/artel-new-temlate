import SelectCustom from "@/components/fields/SelectCustom";
import SelectDate from "@/components/fields/SelectDate";
import useAxios from "@/hooks/useAxios";
import { ProductTypeChildrenData } from "@/interface/interface";
import { customDate } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Col, Form, Modal, Row, Table, TableColumnType } from "antd";
import { FieldProps, FormikProps, useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import { MdCheck, MdEdit } from "react-icons/md";
import * as yup from "yup";
interface ModalPros {
  open?: boolean;
  formik: FormikProps<FieldProps> | any;
  editItem?: ProductTypeChildrenData;
  setEditItem?: React.Dispatch<
    React.SetStateAction<ProductTypeChildrenData | null>
  >;
}
const schemaAuth = yup.object({
  name: yup.string().required("Nomi majburiy"),
  description: yup.string().notRequired(),
  sapCode: yup.string().required("Sab kod kiriting"),
  stateId: yup.number().required("Sab kod kiriting"),
  counterPartyId: yup.number().required("Yetkazib beruvchi majburiy"),
});
interface initialValuesProps {
  productId: number | null;
  wareHouseId: number | null;
  productCategoryTables: {
    idIndex?: number;
    id: number;
    productCategoryId: number | null;
    productCategory: string | null;
    startDate: string;
    new?: boolean;
    endDate: string;
  }[];
}
interface EditableCellProps extends React.HTMLAttributes<HTMLElement> {
  editing: boolean;
  dataIndex: string;
  title: any;
  handleSave: () => void;
  formikProductCategory: any;
  inputType: "date" | "option";
  record: ProductCategoryTablesData;
  index: number;
}
export interface ProductCategoryTablesData {
  id: number;
  productCategoryId: number;
  productCategory: string;
  startDate: string;
  endDate: string | null;
  idIndex?: number | null;
  key?: string;
  percentage: number;
  stateId: number;
  state: string;
}
export interface CategoryData {
  productId: number;
  sapCode: string;
  product: string;
  productCategoryTables: ProductCategoryTablesData[];
}
const CategoryChangeModal: FC<ModalPros> = (props) => {
  const { open, formik, editItem, setEditItem } = props;
  const [editingKey, setEditingKey] = useState<number | null>(null);
  const axiosPrivate = useAxios();
  const formikProductCategory = useFormik<initialValuesProps>({
    initialValues: {
      productId: null,
      wareHouseId: null,
      productCategoryTables: [],
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      console.log(values);

      setEditItem?.(null);
      formikProductCategory.resetForm();
    },
  });
  const { data, isLoading, isFetching, isSuccess } = useQuery({
    queryKey: ["getCategories"],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<CategoryData>(
        `/producttype/getproductcategories`,
        {
          params: {
            productId: editItem?.id,
          },
        }
      );
      return data;
    },
    enabled: !!editItem,
  });
  const isEditing = (record: ProductCategoryTablesData) =>
    record.idIndex === editingKey;
  const handleClose = () => {
    formikProductCategory.resetForm();
    setEditItem?.(null);
  };
  useEffect(() => {
    if (editItem && editItem.idIndex) {
      formikProductCategory.setFieldValue("productId", formik.values.id);
    }
  }, []);

  const columns = [
    {
      title: "Kategoriya",
      dataIndex: "productCategory",
      editable: true,
    },
    {
      title: "Boshlanish sana",
      dataIndex: "startDate",
      render: (val: any) => {
        return customDate(val);
      },
      align: "center" as "center",
      editable: true,
    },
    {
      title: "Tugash sana",
      dataIndex: "endDate",
      render: (val: any) => {
        return customDate(val);
      },
      align: "center" as "center",
      editable: true,
    },
    {
      title: "Amallar",
      align: "center" as "center",
      dataIndex: "operation",
      render: (_: any, record: ProductCategoryTablesData) => {
        const editable = isEditing(record);
        return editable ? (
          <Button
            className="cursor-pointer"
            onClick={() => {
              handleSave(record);
            }}
            variant="text"
            type="text"
            icon={<MdCheck fontSize={14} />}
          />
        ) : (
          <Button
            onClick={() => {
              setEditingKey(record.idIndex ?? 0);
            }}
            disabled={editingKey !== null}
            className="cursor-pointer"
            variant="text"
            type="text"
            icon={<MdEdit fontSize={14} />}
          />
        );
      },
    },
  ];
  const handleSave = (row: any) => {
    const newData = [...formikProductCategory.values.productCategoryTables];
    const index = newData.findIndex((item: any) => row.id === item.id);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    formikProductCategory.setFieldValue("productCategoryTables", newData, true);
    setEditingKey(null);
  };
  const mergedColumns: TableColumnType<ProductCategoryTablesData>[] =
    columns.map((col) => {
      if (!col.editable) {
        return col;
      }
      return {
        ...col,
        onCell: (record: ProductCategoryTablesData) => ({
          record,
          inputType: col.dataIndex === "productCategory" ? "option" : "date",
          dataIndex: col.dataIndex,
          formikProductCategory: formikProductCategory,
          handleSave: handleSave,
          title: col.title,
          editing: isEditing(record),
        }),
      };
    });
  useEffect(() => {
    if (isSuccess && data) {
      formikProductCategory.setFieldValue(
        "productCategoryTables",
        data.productCategoryTables.map((item, index) => ({
          ...item,
          idIndex: index + 1,
          key: index + 1,
        })),
        true
      );
    }
  }, [isSuccess, data]);

  return (
    <Modal
      title={"Hodim yaratish"}
      footer={false}
      open={open}
      width={600}
      onCancel={handleClose}
    >
      <Form
        onFinish={formikProductCategory.handleSubmit}
        layout="vertical"
        className="!mt-3"
      >
        <Row gutter={10}>
          <Col span={12}>
            <SelectDate
              label="Boshlanish sana"
              formik={formikProductCategory}
              fieldName="name"
            />
          </Col>
          <Col span={12}>
            <SelectDate
              label="Tugash sana"
              formik={formikProductCategory}
              fieldName="description"
            />
          </Col>
          <Col span={24}>
            <SelectCustom
              path="manual/stateselectlist"
              label="Holati"
              formik={formikProductCategory}
              fieldName="stateId"
            />
          </Col>
          <Col span={24}>
            <Button
              loading={formikProductCategory.isSubmitting}
              htmlType="button"
              className="w-full !py-4"
              type="primary"
            >
              Kategoriya yangilash
            </Button>
          </Col>
        </Row>
        <div className="mt-5">
          <Table<ProductCategoryTablesData>
            className="!border !rounded-t-lg !border-border"
            columns={mergedColumns}
            components={{
              body: { cell: EditableCell },
            }}
            pagination={false}
            dataSource={formikProductCategory.values.productCategoryTables}
            loading={isLoading || isFetching}
          />
        </div>
      </Form>
    </Modal>
  );
};

export default CategoryChangeModal;

const EditableCell: React.FC<React.PropsWithChildren<EditableCellProps>> = ({
  editing,
  dataIndex,
  title,
  handleSave,
  formikProductCategory,
  inputType,
  record,
  index,
  children,
  ...restProps
}) => {
  const indexItem =
    formikProductCategory?.values.productCategoryTables.findIndex(
      (item: any) => item.id === record.id
    );
  const inputNode =
    inputType === "date" ? (
      <SelectDate
        marginBottom="0px"
        height="30px"
        validation={false}
        formik={formikProductCategory}
        fieldName={`productCategoryTables[${indexItem}].${dataIndex}`}
      />
    ) : (
      <SelectCustom
        marginBottom="0px"
        formik={formikProductCategory}
        height="30px"
        validation={false}
        path="manual/productcategoryselectlist"
        fieldName={`productCategoryTables[${indexItem}].productCategoryId`}
        getFieldName={`productCategoryTables[${indexItem}].${dataIndex}`}
      />
    );

  return (
    <td {...restProps} className="h-3">
      {editing ? inputNode : children}
    </td>
  );
};
