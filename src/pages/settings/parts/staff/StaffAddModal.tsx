import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { StaffData } from "@/interface/interface";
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
  editData?: StaffData | null;
  setEditData?: React.Dispatch<React.SetStateAction<StaffData | null>>;
}
const schemaAuth = yup.object({
  fullName: yup.string().required("Login majburiy"),
  description: yup.string().notRequired(),
  warehouseId: yup.number().notRequired(),
});
interface StaffInitialValues {
  fullName: string;
  description: string | null;
  warehouseId: number | null;
  id?: number | null;
  stateId?: number | null;
}
const StaffAddModal: FC<ModalPros> = (props) => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();

  const formik = useFormik<StaffInitialValues>({
    initialValues: {
      fullName: "",
      description: "",
      warehouseId: warehouseId,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = editData
          ? await axiosPrivate.put("employee/update", values)
          : await axiosPrivate.post("employee/create", values);

        if (response) {
          sendNotification({
            msg: editData?"Hodim muvofoqiyatli o'zgartirildi":"Hodim muvofoqiyatli yaratildi",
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
        fullName: editData.fullName,
        warehouseId: editData.warehouseId,
        description: editData.description,
        id: editData.id,
        stateId: editData.stateId,
      });
    }
  }, [editData]);
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [warehouseId]);
  return (
    <Modal
      title={editData?"Hodimni o'zgartirish":"Hodim yaratish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <InputText
              label="To'liq ismi"
              formik={formik}
              fieldName="fullName"
            />
          </Col>
          <Col span={24}>
            <InputText
              label="Ma'lumot"
              formik={formik}
              fieldName="description"
            />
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

export default StaffAddModal;
