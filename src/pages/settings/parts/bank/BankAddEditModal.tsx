import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import SelectCustomMultiple from "@/components/fields/SelectCustomMultiple";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { BankData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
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
  firmId: yup.number().required("Login majburiy"),
  organizationIds: yup.array().required("Login majburiy"),
});
interface StaffInitialValues {
  name: string;
  firmId: number | null;
  organizationIds: number[] | [];
  id?: number | null;
  stateId?: number | null;
}
const BankAddEditModal: FC<ModalPros> = (props) => {
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const formik = useFormik<StaffInitialValues>({
    initialValues: {
      name: "",
      firmId: null,
      organizationIds: [],
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = editData
          ? await axiosPrivate.put("bank/update", values)
          : await axiosPrivate.post("bank/create", values);

        if (response) {
          sendNotification({
            msg: editData
              ? "Bank muvofoqiyatli o'zgartirildi"
              : "Bank muvofoqiyatli yaratildi",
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
      const { data } = await axiosPrivate.get<BankData>(
        `bank/get/${editData?.id}`
      );
      return data && data;
    },
    enabled: !!editData?.id,
  });
  useEffect(() => {
    if (isSuccess) {
      if (data) {
        formik.setValues({
          name: data.name,
          firmId: data.firmId,
          id: data.id,
          organizationIds: data.organizationBanks.map((item) => item.warehouseId),
          stateId: data.stateId,
        });
      }
    }
  }, [data, isSuccess]);
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [warehouseId]);
  return (
    <Modal
      title={editData ? "Bankni o'zgartirish" : "Bank yaratish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <InputText label="Bank nomi" formik={formik} fieldName="name" />
          </Col>
          <Col span={24}>
            <SelectCustom
              path="manual/firmselectlist"
              label="Firma"
              formik={formik}
              fieldName="firmId"
            />
          </Col>
          <Col span={24}>
            <SelectCustomMultiple
              path="manual/organizationselectlist"
              label="Tashkilot"
              formik={formik}
              fieldName="organizationIds"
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

export default BankAddEditModal;
