import InputNumberFormat from "@/components/fields/InputNumberFormat";
import SelectCustom from "@/components/fields/SelectCustom";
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
  path: string;
  isCurrency?: boolean;
  setEditData?: React.Dispatch<React.SetStateAction<BalanceData | null>>;
}

interface StaffInitialValues {
  remainderDate: string;
  remainderBalance: number | null;
  currencyId?: number | null;
  id?: number | null;
}
const SupplierBankEditModal: FC<ModalPros> = (props) => {
  const {
    open,
    setOpen,
    isCurrency = true,
    refetch,
    editData,
    path,
    setEditData,
  } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const schemaAuth = yup.object({
    remainderBalance: yup.number().required("Login majburiy"),
    ...(isCurrency && { currencyId: yup.number().required("Login majburiy") }),
  });
  const formik = useFormik<StaffInitialValues>({
    initialValues: {
      remainderDate: "",
      remainderBalance: null,
      id: null,
      currencyId: null,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.put(path, values);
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
        remainderBalance: editData.remainderBalance,
        id: editData.id,
        currencyId: editData.currencyId,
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
              label="Balans"
              formik={formik}
              fieldName="remainderBalance"
            />
          </Col>
          {isCurrency && (
            <Col span={24}>
              <SelectCustom
                path="manual/currencyselectlist"
                label="Valyuta turi"
                formik={formik}
                fieldName="currencyId"
              />
            </Col>
          )}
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

export default SupplierBankEditModal;
