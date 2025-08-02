import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { BankData } from "@/interface/interface";
import { Button, Col, Form, Modal, Row } from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect } from "react";
import * as yup from "yup";
interface ModalPros {
  open?: boolean;
  refetch: () => void;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  editData?: BankData | null;
  setEditData?: React.Dispatch<React.SetStateAction<BankData | null>>;
}
const schemaAuth = yup.object({
  name: yup.string().required("Login majburiy"),
});
interface StaffInitialValues {
  name: string;
  id?: number | null;
  stateId?: number | null;
}
const FirmAddEditModal: FC<ModalPros> = (props) => {
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();

  const formik = useFormik<StaffInitialValues>({
    initialValues: {
      name: "",
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = editData
          ? await axiosPrivate.put("firm/update", values)
          : await axiosPrivate.post("firm/create", values);

        if (response) {
          sendNotification({
            msg: editData?"Firma muvofoqiyatli o'zgartirildi":"Firma muvofoqiyatli yaratildi",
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
        name: editData.name,
        id: editData.id,
        stateId: editData.stateId,
      });
    }
  }, [editData]);
  return (
    <Modal
      title={editData?"Firmani o'zgartirish":"Firma yaratish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <InputText label="Firma nomi" formik={formik} fieldName="name" />
          </Col>
          {editData?.id && (
            <Col span={24}>
              <SelectCustom
                path="manual/stateselectlist"
                label="Holati"
                formik={formik}
                fieldName="stateId"
              />
            </Col>
          )}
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

export default FirmAddEditModal;
