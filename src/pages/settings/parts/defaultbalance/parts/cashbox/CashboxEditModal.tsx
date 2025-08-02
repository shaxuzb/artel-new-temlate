import InputNumberFormat from "@/components/fields/InputNumberFormat";
import SelectDate from "@/components/fields/SelectDate";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { BalanceData } from "@/interface/interface";
import { Button, Col, Form, Modal, Row } from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect } from "react";
import * as yup from "yup";
interface ModalPros {
  open?: boolean;
  refetch: () => void;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  editData?: BalanceData | null;
  setEditData?: React.Dispatch<React.SetStateAction<BalanceData | null>>;
}
const schemaAuth = yup.object({
  remainderDate: yup.string().required("s"),
  remainderBalanceUzs: yup.number().required("Login majburiy"),
  remainderBalanceUsd: yup.number().required("Login majburiy"),
});
interface StaffInitialValues {
  remainderDate: string;
  remainderBalanceUzs: number | null;
  remainderBalanceUsd?: number | null;
  id?: number | null;
}
const CashboxEditModal: FC<ModalPros> = (props) => {
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();

  const formik = useFormik<StaffInitialValues>({
    initialValues: {
      remainderDate: "",
      remainderBalanceUzs: null,
      id: null,
      remainderBalanceUsd: null,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.put(
          "balanceinfo/setcashboxremainderbalance",
          values
        );
        if (response) {
          sendNotification({
            msg: "Balans muvofoqiyatli o'zgartirildi",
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
        remainderDate: editData.remainderDate,
        remainderBalanceUzs: editData.remainderBalanceUzs,
        id: editData.id,
        remainderBalanceUsd: editData.remainderBalanceUsd,
      });
    }
  }, [editData]);
  return (
    <Modal
      title={"Balansni o'zgartirish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <InputNumberFormat
              label="Balans so'mda"
              formik={formik}
              fieldName="remainderBalanceUzs"
            />
          </Col>
          <Col span={24}>
            <InputNumberFormat
              label="Balans valyutada"
              formik={formik}
              fieldName="remainderBalanceUsd"
            />
          </Col>
          <Col span={24}>
            <SelectDate
              label="Sana"
              formik={formik}
              fieldName="remainderDate"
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

export default CashboxEditModal;
