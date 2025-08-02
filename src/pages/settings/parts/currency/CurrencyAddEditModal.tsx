import InputNumberFormat from "@/components/fields/InputNumberFormat";
import SelectCustom from "@/components/fields/SelectCustom";
import SelectDate from "@/components/fields/SelectDate";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { CurrencyData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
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
  editData?: CurrencyData | null;
  setEditData?: React.Dispatch<React.SetStateAction<CurrencyData | null>>;
}
const schemaAuth = yup.object({
  exchangeRate: yup.number().required("Login majburiy"),
  rateDate: yup.string().required(),
  warehouseId: yup.number().notRequired(),
});
interface ClientInitialValues {
  exchangeRate: number | null;
  rateDate: string;
  warehouseId: number | null;
  id?: number | null;
  stateId?: number | null;
}
const CurrencyAddEditModal: FC<ModalPros> = (props) => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();

  const formik = useFormik<ClientInitialValues>({
    initialValues: {
      exchangeRate: null,
      rateDate: dayjs().format("YYYY-MM-DDTHH:mm"),
      warehouseId: warehouseId,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = editData
          ? await axiosPrivate.put("currencyexchangerate/update", values)
          : await axiosPrivate.post("currencyexchangerate/create", values);

        if (response) {
          sendNotification({
            msg: editData
              ? "Valyuta muvofoqiyatli o'zgartirildi"
              : "Valyuta muvofoqiyatli yaratildi",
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
        exchangeRate: editData.exchangeRate,
        rateDate: editData.rateDate,
        warehouseId: editData.warehouseId,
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
      title={editData ? "Valyutani o'zgartirish" : "Valyuta yaratish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <InputNumberFormat
              label="Dollar narxi"
              formik={formik}
              fieldName="exchangeRate"
            />
          </Col>
          <Col span={24}>
            <SelectDate label="Sana" formik={formik} fieldName="rateDate" />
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

export default CurrencyAddEditModal;
