import InputNumberFormat from "@/components/fields/InputNumberFormat";
import SelectCustom from "@/components/fields/SelectCustom";
import SelectDate from "@/components/fields/SelectDate";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { DebtFromSupplierData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Button, Col, Form, Modal, Row } from "antd";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import { useFormik } from "formik";
import { FC, useEffect } from "react";
import * as yup from "yup";
interface ModalPros {
  open?: boolean;
  refetch: () => void;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  editData?: DebtFromSupplierData | null;
  setEditData?: React.Dispatch<
    React.SetStateAction<DebtFromSupplierData | null>
  >;
}
const schemaAuth = yup.object({
  remainderDate: yup.string().required("Login majburiy"),
  remainderBalance: yup.number().required("Login majburiy"),
  counterPartyId: yup.number().required("Login majburiy"),
  currencyId: yup.number().required("Login majburiy"),
  organizationIds: yup.number().required("Login majburiy"),
});
interface InitialValues {
  remainderDate: string;
  remainderBalance: number | null;
  currencyId: number | null;
  warehouseId: number | null;
  counterPartyId: number | null;
  id?: number | null;
  stateId?: number | null;
}
const DebtFromSupplierAddEditModal: FC<ModalPros> = (props) => {
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const formik = useFormik<InitialValues>({
    initialValues: {
      remainderDate: dayjs().format("YYYY-MM-DDTHH:mm"),
      remainderBalance: null,
      currencyId: null,
      counterPartyId: null,
      warehouseId: warehouseId,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = editData
          ? await axiosPrivate.put("debtfromcounterparty/update", values)
          : await axiosPrivate.post("debtfromcounterparty/create", values);

        if (response) {
          sendNotification({
            msg: editData
              ? "Yetkazib beruvchidan qarz o'zgartirildi"
              : "Yetkazib beruvchidan qarz biriktirildi",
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
  const { data, isSuccess } = useQuery({
    queryKey: ["bankGEt", editData?.id],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<DebtFromSupplierData>(
        `debtfromcounterparty/get/${editData?.id}`
      );
      return data && data;
    },
    enabled: !!editData?.id,
  });
  useEffect(() => {
    if (isSuccess) {
      if (data) {
        formik.setValues({
          remainderDate: data.remainderDate,
          remainderBalance: data.remainderBalance,
          currencyId: data.currencyId,
          counterPartyId: data.counterPartyId,
          id: data.id,
          warehouseId: data.warehouseId,
        });
      }
    }
  }, [data, isSuccess]);
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [warehouseId]);
  return (
    <Modal
      title={
        editData
          ? "Yetkazib beruvchidan qarzni o'zgartirish"
          : "Yetkazib beruvchidan qarz biriktirish"
      }
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <SelectDate
              label="Sana"
              formik={formik}
              fieldName="remainderDate"
            />
          </Col>
          <Col span={24}>
            <InputNumberFormat
              label="Summa"
              formik={formik}
              fieldName="remainderBalance"
            />
          </Col>
          <Col span={24}>
            <SelectCustom
              path="manual/currencyselectlist"
              label="Valyuta turi"
              formik={formik}
              fieldName="currencyId"
            />
          </Col>
          <Col span={24}>
            <SelectCustom
              path="manual/counterpartyselectlist"
              label="Yetkazib beruvchi"
              formik={formik}
              fieldName="counterPartyId"
            />
          </Col>
          <Col span={24}>
            <SelectCustom
              path="manual/organizationselectlist"
              label="Tashkilot"
              formik={formik}
              fieldName="organizationIds"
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

export default DebtFromSupplierAddEditModal;
