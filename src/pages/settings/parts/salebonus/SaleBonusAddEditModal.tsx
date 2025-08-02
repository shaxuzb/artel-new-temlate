import InputNumberFormat from "@/components/fields/InputNumberFormat";
import SelectCustom from "@/components/fields/SelectCustom";
import SelectFromToDate from "@/components/fields/SelectFromToDate";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { SaleBonusData } from "@/interface/interface";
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
  editData?: SaleBonusData | null;
  setEditData?: React.Dispatch<React.SetStateAction<SaleBonusData | null>>;
}
const schemaAuth = yup.object({
  startDate: yup.string().required("Login majburiy"),
  endDate: yup.string().required("Login majburiy"),
  managerBonus: yup.number().notRequired(),
  directorBonus: yup.number().notRequired(),
  warehouseId: yup.number().notRequired(),
});
interface InitialValues {
  startDate: string;
  endDate: string;
  managerBonus: number | null;
  directorBonus: number | null;
  warehouseId: number | null;
  id?: number | null;
  stateId?: number | null;
}
const SaleBonusAddEditModal: FC<ModalPros> = (props) => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();

  const formik = useFormik<InitialValues>({
    initialValues: {
      startDate: dayjs().startOf("month").format("YYYY-MM-DDTHH:mm"),
      endDate: dayjs().endOf("month").format("YYYY-MM-DDTHH:mm"),
      managerBonus: null,
      directorBonus: null,
      warehouseId: warehouseId,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = editData
          ? await axiosPrivate.put("salebonusforemployee/update", values)
          : await axiosPrivate.post("salebonusforemployee/create", values);

        if (response) {
          sendNotification({
            msg: editData
              ? "Bonus muvofoqiyatli o'zgartirildi"
              : "Bonus muvofoqiyatli yaratildi",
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
        startDate: editData.startDate,
        endDate: editData.endDate,
        directorBonus: editData.directorBonus,
        managerBonus: editData.managerBonus,
        warehouseId: warehouseId,
        id: editData.id,
        stateId: editData.stateId,
      });
    }
  }, [editData, warehouseId]);

  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [warehouseId]);
  return (
    <Modal
      title={editData ? "Bonusni o'zgartirish" : "Bonus yaratish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <SelectFromToDate
              label="Sanani tanlang"
              placeholder="Boshlanish sanasi,Tugash sanasi"
              formik={formik}
              fieldName="startDate,endDate"
            />
          </Col>
          <Col span={24}>
            <InputNumberFormat
              label="Menejer bonusi"
              formik={formik}
              fieldName="managerBonus"
            />
          </Col>
          <Col span={24}>
            <InputNumberFormat
              label="Direktor bonusi"
              formik={formik}
              fieldName="directorBonus"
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

export default SaleBonusAddEditModal;
