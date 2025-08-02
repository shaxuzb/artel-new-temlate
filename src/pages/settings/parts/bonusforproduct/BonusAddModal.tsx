import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { useAppSelector } from "@/store/hooks";
import { Button, Col, Form, Modal, Row } from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect } from "react";
import * as yup from "yup";
import { BonusForProductTypeChildData } from "./BonusForProduct";
interface ModalPros {
  open?: boolean;
  refetch: () => void;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  selecttedProducts?: BonusForProductTypeChildData[];
  setSelectList?: React.Dispatch<
    React.SetStateAction<BonusForProductTypeChildData[]>
  >;
}

const schemaAuth = yup.object({
  products: yup.array().required("Login majburiy"),
});
interface StaffInitialValues {
  products: any[];
}
const BonusAddModal: FC<ModalPros> = (props) => {
  const { open, setOpen, selecttedProducts, setSelectList, refetch } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const formik = useFormik<StaffInitialValues>({
    initialValues: {
      products:
        selecttedProducts?.map((item) => ({
          byBonus: item.byBonus,
          bySale: item.bySale,
          productId: item.productId,
        })) ?? [],
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.put(
          "bonussetting/setbonus",
          values
        );

        if (response) {
          sendNotification({
            msg: "Bonus muvofoqiyatli biriktirildi",
            variant: "success",
          });
          setOpen?.(false);
          setSelectList?.([]);
          formik.resetForm();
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
    setOpen?.(false);
  };

  useEffect(() => {
    if (selecttedProducts) {
      formik.setFieldValue(
        "products",
        selecttedProducts.map((item) => ({
          byBonus: item.byBonus,
          bySale: item.bySale,
          productId: item.productId,
        }))
      );
    }
  }, [selecttedProducts, open]);
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [warehouseId]);
  return (
    <Modal
      title={"Bonus biriktirish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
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

export default BonusAddModal;
