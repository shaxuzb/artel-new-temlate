import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import { ProductTypeChildrenData } from "@/interface/interface";
import { Button, Col, Form, Modal, Row } from "antd";
import { FieldProps, FormikProps, useFormik } from "formik";
import { FC, useEffect } from "react";
import * as yup from "yup";
interface ModalPros {
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  formik: FormikProps<FieldProps> | any;
  editItem?: ProductTypeChildrenData;
  setEditItem?: React.Dispatch<
    React.SetStateAction<ProductTypeChildrenData | undefined>
  >;
}
const schemaAuth = yup.object({
  name: yup.string().required("Nomi majburiy"),
  description: yup.string().notRequired(),
  sapCode: yup.string().required("Sab kod kiriting"),
  stateId: yup.number().required("Sab kod kiriting"),
  productCategoryId: yup.number().required("Yetkazib beruvchi majburiy"),
});
interface initialValuesProps {
  idIndex?: number;
  name: string;
  description: string;
  sapCode: string;
  productCategoryId: number | null;
  productCategory: string | null;
  new?: boolean;
  stateId: number | null;
}
const AddProductTypeModal: FC<ModalPros> = (props) => {
  const { open, setOpen, formik, editItem, setEditItem } = props;

  const formikProduct = useFormik<initialValuesProps>({
    initialValues: {
      name: "",
      description: "",
      sapCode: "",
      productCategoryId: null,
      productCategory: "",
      new: false,
      stateId: 1,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      if (editItem?.idIndex) {
        formik.setFieldValue(
          "products",
          formik.values.products.map((oldItems: ProductTypeChildrenData) =>
            oldItems.idIndex === values.idIndex
              ? {
                  ...oldItems,
                  ...values,
                }
              : oldItems
          )
        );
      } else {
        formik.setFieldValue("products", [
          ...formik.values.products,
          {
            ...values,
            new: true,
            idIndex:
              formik.values.products.length > 0
                ? formik.values.products[0].idIndex + 1
                : 1,
          },
        ]);
      }
      setOpen?.(false);
      setEditItem?.(undefined);
      formikProduct.resetForm();
    },
  });
  const handleClose = () => {
    formikProduct.resetForm();
    setOpen?.(false);
    setEditItem?.(undefined);
  };
  useEffect(() => {
    if (editItem && editItem.idIndex) {
      formikProduct.setValues({
        description: editItem.description ?? "",
        name: editItem.name,
        sapCode: editItem.sapCode,
        stateId: editItem.stateId,
        productCategoryId: editItem.productCategoryId,
        productCategory: editItem.productCategory,
        idIndex: editItem.idIndex,
      });
    }
  }, []);
  return (
    <Modal
      title={"Hodim yaratish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form
        onFinish={formikProduct.handleSubmit}
        layout="vertical"
        className="!mt-3"
      >
        <Row gutter={10}>
          <Col span={24}>
            <InputText label="Nomi" formik={formikProduct} fieldName="name" />
          </Col>
          {!editItem && (
            <Col span={24}>
              <SelectCustom
                label="Mahsulot kategoriyasi"
                path="manual/productcategoryselectlist"
                formik={formikProduct}
                fieldName="productCategoryId"
                getFieldName="productCategory"
              />
            </Col>
          )}
          <Col span={24}>
            <InputText
              label="Ma'lumot"
              formik={formikProduct}
              fieldName="description"
            />
          </Col>
          <Col span={24}>
            <InputText
              label="Sab kod"
              formik={formikProduct}
              fieldName="sapCode"
            />
          </Col>
          {editItem?.idIndex && (
            <Col span={24}>
              <SelectCustom
                path="manual/stateselectlist"
                label="Holati"
                formik={formikProduct}
                fieldName="stateId"
              />
            </Col>
          )}
          <Col span={24}>
            <Button
              loading={formikProduct.isSubmitting}
              htmlType="submit"
              className="w-full !py-4"
              type="primary"
            >
              Qo'shish
            </Button>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default AddProductTypeModal;
