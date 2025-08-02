import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { ProductAcceptedData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { Button, Col, Form, Modal, Row } from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect } from "react";
import * as yup from "yup";
interface ModalPros {
  open?: boolean;
  refetch: () => void;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  editData?: ProductAcceptedData | null | any;
  setEditData?: React.Dispatch<
    React.SetStateAction<ProductAcceptedData | null | any>
  >;
}
const schemaAuth = yup.object({
  name: yup.string().required("Login majburiy"),
  sapCode: yup.string().required("Login majburiy"),
  description: yup.string().notRequired(),
  productTypeId: yup.number().required("Login majburiy"),
  counterPartyId: yup.number().required("Login majburiy"),
  isMandatory: yup.boolean().required("Login majburiy"),
});
interface ProductInitialValues {
  productTypeId: number | null;
  name: string;
  sapCode: string;
  description: string;
  counterPartyId: number | null;
  isMandatory: boolean;
}
const ProductCreateModal: FC<ModalPros> = (props) => {
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const formik = useFormik<ProductInitialValues>({
    initialValues: {
      productTypeId: null,
      name: "",
      sapCode: "",
      description: "",
      counterPartyId: null,
      isMandatory: true,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.post("product/create", values);

        if (response) {
          sendNotification({
            msg: "Mahsulot muvofoqiyatli yaratildi",
            variant: "success",
          });
          setOpen?.(false);
          formik.resetForm();
          setEditData?.(null);
          refetch();
        }
      } catch (err: unknown) {
        if (err instanceof AxiosError) {
          sendNotification({
            msg: err.response?.data?.detail || err.message,
            variant: "error",
          });
        } else if (err instanceof Error) {
          sendNotification({
            msg: err.message,
            variant: "error",
          });
        } else {
          sendNotification({
            msg: "Unknown error occurred",
            variant: "error",
          });
        }
      }
    },
  });
  const handleClose = () => {
    formik.resetForm();
    setEditData?.(null);
    setOpen?.(false);
  };

  useEffect(() => {
    if (editData) {
      formik.setValues({
        productTypeId: null,
        name: editData.name,
        sapCode: editData.sapCode,
        description: "",
        counterPartyId: editData.counterPartyId,
        isMandatory: editData.customSearialNumber ? true : false,
      });
    }
  }, [editData]);
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [warehouseId]);
  console.log(formik.values);

  return (
    <Modal
      title={"Mahsulot yaratish"}
      footer={false}
      open={open}
      width={600}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24} sm={{ span: 12 }} md={{ span: 12 }}>
            <SelectCustom
              path="manual/producttypeselectlist"
              label="Mahsulot turi"
              formik={formik}
              fieldName="productTypeId"
            />
          </Col>
          <Col span={24} sm={{ span: 12 }} md={{ span: 12 }}>
            <InputText label="Mahsulot nomi" formik={formik} fieldName="name" />
          </Col>
          <Col span={24} sm={{ span: 12 }} md={{ span: 12 }}>
            <InputText label="Sab kod" formik={formik} fieldName="sapCode" />
          </Col>
          <Col span={24} sm={{ span: 12 }} md={{ span: 12 }}>
            <InputText
              label="Ma'lumot"
              formik={formik}
              fieldName="description"
            />
          </Col>
          <Col span={24} sm={{ span: 12 }} md={{ span: 12 }}>
            <SelectCustom
              path="manual/counterpartyselectlist"
              label="Yetkazib beruvchi"
              formik={formik}
              fieldName="counterPartyId"
            />
          </Col>
          <Col span={24}>
            <Button
              loading={formik.isSubmitting}
              htmlType="submit"
              className="w-full !py-4"
              type="primary"
            >
              Saqlash
            </Button>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default ProductCreateModal;
