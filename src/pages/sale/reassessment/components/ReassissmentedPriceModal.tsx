import SelectDate from "@/components/fields/SelectDate";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { PriceListProductsData } from "@/interface/interface";
import { numberSpacing } from "@/utils/utils";
import { Button, Form, Modal, Table, TableColumnType } from "antd";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import { useFormik } from "formik";
import { FC, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
interface ReassissmentedPriceModalProps {
  open: boolean;
  onClose: () => void;
  data: PriceListProductsData[];
  refetch: () => void;
}
const validationSchema = yup.object({
  productRevaluationTables: yup
    .array()
    .min(1, "Mahsulot yuq")
    .required("Mahsulot yuq"),
});
interface initialValues {
  description: string;
  docDate: string;
  productRevaluationTables: {
    productId: number;
    oldPrice: number;
    newPrice: number;
  }[];
}
const ReassissmentedPriceModal: FC<ReassissmentedPriceModalProps> = (props) => {
  const { t } = useTranslation();
  const { data, open, onClose, refetch } = props;
  const axiosPrivate = useAxios();
  const navigate = useNavigate();
  const sendNotification = useNotification();
  const formik = useFormik<initialValues>({
    initialValues: {
      description: "",
      docDate: dayjs().format("YYYY-MM-DDTHH:mm"),
      productRevaluationTables: [],
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.post(
          "/productrevaluation/create",
          values
        );
        if (response) {
          localStorage.removeItem("reassissmentPriceList");
          onClose();
          refetch();
          navigate(-1);
          formik.resetForm();
          sendNotification({
            msg: "Narxlar muvofoqiyatli o'zgartirildi",
            variant: "success",
          });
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

  const tableColumnLabels: TableColumnType<PriceListProductsData>[] = [
    {
      dataIndex: "product",
      title: t("common.table.header.productName"),
    },
    {
      dataIndex: "oldPrice",
      title: t("Eski narxi"),
      className: "text-nowrap",
      align: "center",
      render: (value) => {
        return (
          <span className="text-[#8c0000a5]">
            {numberSpacing(value) + " $"}
          </span>
        );
      },
    },
    {
      dataIndex: "newPrice",
      title: t("Yangi narxi"),
      className: "text-nowrap",
      align: "center",
      render: (value) => {
        return numberSpacing(value) + " $";
      },
    },
  ];
  const handleClose = () => {
    onClose();
  };
  useEffect(() => {
    formik.setFieldValue(
      "productRevaluationTables",
      data.map((item) => ({
        productId: item.productId,
        oldPrice: item.oldPrice,
        newPrice: item.newPrice,
      }))
    );
  }, [data]);
  return (
    <Modal
      open={open}
      title={"Narxlar"}
      onCancel={handleClose}
      width={700}
      footer={false}
    >
      <Form onFinish={formik.handleSubmit}>
        <Table
          columns={tableColumnLabels}
          dataSource={data}
          pagination={false}
          scroll={{ y: "calc(100vh - 360px)", x: "max-content" }}
          footer={() => {
            return (
                <div className="flex justify-between mt-4">
                  <div>
                    <SelectDate
                      fieldName="docDate"
                      formik={formik}
                    />
                  </div>
                  <div>
                    <Button
                      type="primary"
                      loading={formik.isSubmitting}
                      htmlType="submit"
                    >
                      Saqlash
                    </Button>
                  </div>
                </div>
            );
          }}
        />
      </Form>
    </Modal>
  );
};

export default ReassissmentedPriceModal;
