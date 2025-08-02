import InputPhoneNumber from "@/components/fields/InputPhoneNumber";
import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { ClientData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { Button, Col, Form, FormProps, Modal, Row, Switch } from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect } from "react";
import * as yup from "yup";
interface ModalPros {
  open?: boolean;
  refetch?: () => void;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  editData?: ClientData | null;
  setEditData?: React.Dispatch<React.SetStateAction<ClientData | null>>;
}
const schemaAuth = yup.object({
  fullName: yup.string().required("Login majburiy"),
  phoneNumber: yup.string().notRequired(),
  warehouseId: yup.number().notRequired(),
  isPossibleBorrow: yup.boolean().required("Login majburiy"),
});
interface ClientInitialValues {
  fullName: string;
  phoneNumber: string;
  isPossibleBorrow: boolean;
  warehouseId: number | null;
  id?: number | null;
  stateId?: number | null;
}
const ClientAddModal: FC<ModalPros> = (props) => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();

  const formik = useFormik<ClientInitialValues>({
    initialValues: {
      fullName: "",
      phoneNumber: "",
      isPossibleBorrow: false,
      warehouseId: warehouseId,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = editData
          ? await axiosPrivate.put("client/update", values)
          : await axiosPrivate.post("client/create", values);

        if (response) {
          sendNotification({
            msg: editData
              ? "Mijoz muvofoqiyatli o'zgartirildi"
              : "Mijoz muvofoqiyatli yaratildi",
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
        fullName: editData.fullName,
        warehouseId: editData.warehouseId,
        phoneNumber: editData.phoneNumber,
        isPossibleBorrow: editData.isPossibleBorrow,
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
      title={editData ? "Mijozni o'zgartirish" : "Mijoz yaratish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
      onClose={handleClose}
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
            <InputPhoneNumber
              label="Aloqa nomeri"
              formik={formik}
              fieldName="phoneNumber"
            />
          </Col>
          <Col span={24}>
            <Form.Item<FormProps>
              className="!flex !flex-col"
              label={"Qarzga berish"}
              validateStatus={
                formik.touched.isPossibleBorrow &&
                formik.errors.isPossibleBorrow
                  ? "error"
                  : ""
              }
              help={
                formik.touched.isPossibleBorrow &&
                formik.errors.isPossibleBorrow
              }
              rules={[
                { required: true, message: "Please input your password!" },
              ]}
            >
              <Switch
                checked={formik.values.isPossibleBorrow}
                onChange={(event) => {
                  let value = event;
                  formik.setFieldValue("isPossibleBorrow", value, true);
                }}
                style={{}}
              />
            </Form.Item>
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

export default ClientAddModal;
