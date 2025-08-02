import SelectDate from "@/components/fields/SelectDate";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { SaleData } from "@/interface/interface";
import { Button, Col, Form, Modal, Row } from "antd";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import { useFormik } from "formik";
import { FC, useEffect } from "react";
import * as yup from "yup";
interface ModalPros {
  open?: boolean;
  refetch?: () => void;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  editData?: SaleData | null;
  setEditData?: React.Dispatch<React.SetStateAction<SaleData | null>>;
}
const schemaAuth = yup.object({
  saleDate: yup.string().required(),
});
interface ClientInitialValues {
  saleDate: string;
  saleId?: number | null;
}
const DateUpdateModal: FC<ModalPros> = (props) => {
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();

  const formik = useFormik<ClientInitialValues>({
    initialValues: {
      saleDate: dayjs().format("YYYY-MM-DDTHH:mm"),
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.post("sale/setsaledate", values);

        if (response) {
          sendNotification({
            msg: "Sana muvofoqiyatli o'zgartirildi",
            variant: "success",
          });
          setOpen?.(false);
          formik.resetForm();
          refetch?.();
          setEditData?.(null);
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
    setOpen?.(false);
    setEditData?.(null);
  };
  useEffect(() => {
    if (editData) {
      formik.setValues({
        saleDate: editData.docDate,
        saleId: editData.id,
      });
    }
  }, [editData]);

  //   useEffect(() => {
  //     formik.setFieldValue("warehouseId", warehouseId, true);
  //   }, [warehouseId]);
  return (
    <Modal
      title={"Sanani o'zgartirish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <SelectDate label="Sana" formik={formik} fieldName="saleDate" />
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

export default DateUpdateModal;
