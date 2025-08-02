import MainCard from "@/components/cards/MainCard";
import InputNumberFormater from "@/components/fields/InputNumberFormat";
import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import SelectDate from "@/components/fields/SelectDate";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { useAppSelector } from "@/store/hooks";
import { Button, Col, Form, Row } from "antd";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import { useFormik } from "formik";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import * as yup from "yup";
interface initialValuesType {
  paymentSystemTypeId: number | null;
  bankId: number | null;
  paymentDate: string;
  currencyId: number | null;
  amount: number | null;
  transactionTypeCode: string;
  description: string;
  stateId?: number | null;
  saleId?: number | null;
  clientId?: number | null;
  operationTypeId: number;
  id?: number | null;
  warehouseId: number | null;
}
const Payment = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const params = useParams();
  const navigate = useNavigate();
  const axiosPrivate = useAxios();
  const location = useLocation();
  const sendNotification = useNotification();
  const schemaAuth = yup.object({
    paymentSystemTypeId: yup.number().required("To'lov turi majburiy"),
    bankId: yup
      .number()
      .when("paymentSystemTypeId", (paymentSystem, schema) => {
        if (paymentSystem[0] !== null && paymentSystem.includes(1)) {
          return schema.required("Bankni tanlash majburiy");
        } else {
          return schema.notRequired();
        }
      }),
    paymentDate: yup.string().required("Sana majburiy"),
    currencyId: yup.number().required("Valyuta turi majburiy"),
    clientId: yup.number().required("Mijoz majburiy"),
    amount: yup.number().required("Summani kiriting"),
    transactionTypeCode: yup.string().required(""),
    description: yup.string().notRequired(),
  });
  const formik = useFormik<initialValuesType>({
    initialValues: {
      paymentSystemTypeId: null,
      bankId: null,
      warehouseId: warehouseId,
      paymentDate: dayjs().format("YYYY-MM-DDTHH:mm"),
      currencyId: null,
      clientId: null,
      saleId: null,
      operationTypeId: 1,
      amount: null,
      transactionTypeCode: "CLIENT_PAY",
      description: "",
      ...(params.id && { stateId: null, id: null }),
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.post(
          "/clienttransaction/create",
          values
        );
        if (response) {
          navigate(
            location.pathname.split("/").slice(0, -1).join("/") +
              "/payment-history"
          );
          formik.resetForm();
          sendNotification({
            msg: "To'lov muvofoqiyatli amalga oshirildi",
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
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
    formik.setFieldValue("clientId", params.id, true);
    if (formik.values.paymentSystemTypeId === 2) {
      formik.setFieldValue("bankId", null, true);
    }
    if (formik.values.paymentSystemTypeId === 1) {
      formik.setFieldValue("currencyId", 1, true);
    }
  }, [formik.values.paymentSystemTypeId, warehouseId]);

  return (
    <div className="flex justify-center mt-5">
      <MainCard className="p-3 w-[350px]">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">{t("To'lov yaratish")}</h2>
        </div>
        <div className="mt-4">
          <Form layout="vertical" onFinish={formik.handleSubmit}>
            <Row gutter={16}>
              <Col span={12}>
                <SelectDate
                  fieldName="paymentDate"
                  label="Sana"
                  formik={formik}
                />
              </Col>
              <Col span={12}>
                <SelectCustom
                  fieldName="paymentSystemTypeId"
                  label="To'lov turi"
                  path="/manual/paymentsystemtypeselectlist"
                  formik={formik}
                />
              </Col>
              <Col span={12}>
                <SelectCustom
                  fieldName="currencyId"
                  label="Valyuta turi"
                  path="/manual/currencyselectlist"
                  disabled={
                    formik.values.paymentSystemTypeId === 1 ? true : false
                  }
                  formik={formik}
                />
              </Col>
              <Col span={12}>
                <SelectCustom
                  fieldName="bankId"
                  label="Bank"
                  path="/manual/bankselectlist"
                  formik={formik}
                  disabled={
                    formik.values.paymentSystemTypeId === 2 ? true : false
                  }
                />
              </Col>
              <Col span={24}>
                <InputNumberFormater
                  label="Summa"
                  fieldName="amount"
                  formik={formik}
                />
              </Col>
              {/* <Col span={12}>
                <InputNumberFormater
                  label="Kurs"
                  fieldName="exchangeAmount"
                  formik={formik}
                />
              </Col> */}
              <Col span={24}>
                <InputText
                  label="Ma'lumot"
                  fieldName="description"
                  formik={formik}
                />
              </Col>
            </Row>
            <div className="flex justify-end items-center">
              <Button
                type="primary"
                loading={formik.isSubmitting}
                htmlType="submit"
              >
                Saqlash
              </Button>
            </div>
          </Form>
        </div>
      </MainCard>
    </div>
  );
};

export default Payment;
