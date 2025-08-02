import InputNumberFormat from "@/components/fields/InputNumberFormat";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { PriceListProductsData } from "@/interface/interface";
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
  selecttedProducts?: PriceListProductsData[];
  setSelectList?: React.Dispatch<React.SetStateAction<PriceListProductsData[]>>;
}
interface ProductPriceData {
  id: number;
  organization: string | null;
  warehouseId: number;
  percent: number;
  percentForNineMonth: number;
  percentForSixMonth: number;
  percentForThreeMonth: number;
  percentForTwelveMonth: number;
}
const schemaAuth = yup.object({
  percent: yup.number().required("Login majburiy"),
  percentForNineMonth: yup.number().required("Login majburiy"),
  percentForSixMonth: yup.number().required("Login majburiy"),
  percentForThreeMonth: yup.number().required("Login majburiy"),
  percentForTwelveMonth: yup.number().required("Login majburiy"),
  warehouseId: yup.number().required("Login majburiy"),
});
interface StaffInitialValues {
  percent: number | null;
  percentForNineMonth: number | null;
  percentForSixMonth: number | null;
  percentForThreeMonth: number | null;
  percentForTwelveMonth: number | null;
  warehouseId: number | null;
  id?: number | null;
  stateId?: number | null;
}
const ChangePercentModal: FC<ModalPros> = (props) => {
  const { open, setOpen, selecttedProducts, setSelectList, refetch } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const formik = useFormik<StaffInitialValues>({
    initialValues: {
      percent: null,
      percentForNineMonth: null,
      percentForSixMonth: null,
      percentForThreeMonth: null,
      percentForTwelveMonth: null,
      warehouseId: null,
      stateId: 1,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.put("productprice/update", {
          ...values,
          productIds: selecttedProducts?.map((item) => item.productId),
        });

        if (response) {
          sendNotification({
            msg: "Foiz muvofoqiyatli yaratildi",
            variant: "success",
          });
          setOpen?.(false);
          setSelectList?.([]);
          formik.resetForm();
          refetch();
          refetchModal();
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
  const {
    data,
    isSuccess,
    refetch: refetchModal,
  } = useQuery({
    queryKey: ["percentPriceListGet", warehouseId],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<ProductPriceData>(
        `productprice/get`,
        {
          params: {
            warehouseId: warehouseId,
          },
        }
      );
      return data && data;
    },
    enabled: open,
  });
  useEffect(() => {
    if (isSuccess) {
      if (data) {
        formik.setValues({
          percent: data.percent,
          percentForNineMonth: data.percentForNineMonth,
          percentForSixMonth: data.percentForSixMonth,
          percentForThreeMonth: data.percentForThreeMonth,
          percentForTwelveMonth: data.percentForTwelveMonth,
          id: data.id,
          stateId: 1,
          warehouseId: data.warehouseId,
        });
      }
    }
  }, [data, isSuccess, open]);
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [warehouseId]);
  return (
    <Modal
      title={"Foizni o'zgartirish"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <InputNumberFormat
              label="Sotuvdagi foiz"
              formik={formik}
              fieldName="percent"
            />
          </Col>
          <Col span={24}>
            <InputNumberFormat
              label="3 oylik foiz"
              formik={formik}
              fieldName="percentForThreeMonth"
            />
          </Col>
          <Col span={24}>
            <InputNumberFormat
              label="6 oylik foiz"
              formik={formik}
              fieldName="percentForSixMonth"
            />
          </Col>
          <Col span={24}>
            <InputNumberFormat
              label="9 oylik foiz"
              formik={formik}
              fieldName="percentForNineMonth"
            />
          </Col>
          <Col span={24}>
            <InputNumberFormat
              label="1 yillik foiz"
              formik={formik}
              fieldName="percentForTwelveMonth"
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

export default ChangePercentModal;
