import MainCard from "@/components/cards/MainCard";
import InputNumberFormater from "@/components/fields/InputNumberFormat";
import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import SelectDate from "@/components/fields/SelectDate";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { FinancialData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Button, Col, Form, Row, Spin } from "antd";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import { useFormik } from "formik";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FaBackward } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import * as yup from "yup";
interface initialValuesType {
  paymentSystemTypeId: number | null;
  bankId: number | null;
  paymentDate: string;
  currencyId: number | null;
  amount: number | null;
  exchangeAmount: number | null;
  description: string;
  stateId?: number | null;
  saleId?: number | null;
  clientId?: number | null;
  operationTypeId: number;
  id?: number | null;
  warehouseId: number | null;
}
const PaymentClientAddEdit = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const params = useParams();
  const navigate = useNavigate();
  const axiosPrivate = useAxios();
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
    exchangeAmount: yup.number().required("Kursni kiriting"),
    operationTypeId: yup.number().required("Kursni kiriting"),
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
      amount: null,
      exchangeAmount: null,
      operationTypeId: 1,
      description: "",
      ...(params.id && { stateId: null, id: null }),
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = params.id
          ? await axiosPrivate.put(
              `/clienttransaction/update/${params.id}`,
              values
            )
          : await axiosPrivate.post("/clienttransaction/create", values);
        if (response) {
          navigate(-1);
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

  const { data, isSuccess, isLoading, isFetching } = useQuery({
    queryKey: ["clientPayment", params.id],
    queryFn: async (): Promise<FinancialData> => {
      const response = await axiosPrivate.get<FinancialData>(
        `/clienttransaction/get/${params.id}`,
        {
          params: {
            operationTypeId: 1,
          },
        }
      );
      return response.data;
    },

    enabled: !!params.id,
  });
  useEffect(() => {
    if (isSuccess) {
      if (data) {
        formik.setValues({
          amount: data.amount,
          bankId: data.bankId,
          warehouseId: warehouseId,
          currencyId: data.currencyId,
          exchangeAmount: data.exchangeAmount,
          paymentDate: data.paymentDate,
          paymentSystemTypeId: data.paymentSystemTypeId,
          description: data.description,
          operationTypeId: data.operationTypeId,
          id: data.id,
          stateId: data.stateId,
        });
      }
    }
  }, [isSuccess]);
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
    if (formik.values.paymentSystemTypeId === 2) {
      formik.setFieldValue("bankId", null, true);
    }
    if (formik.values.paymentSystemTypeId === 1) {
      formik.setFieldValue("currencyId", 1, true);
    }
  }, [formik.values.paymentSystemTypeId, warehouseId]);

  return (
    <Spin spinning={isLoading || isFetching}>
      <MainCard className="p-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            {params.id ? t("To'lovni o'zgartirish") : t("To'lov yaratish")}
          </h2>
          <Button
            type="primary"
            onClick={() => navigate(-1)}
            icon={<FaBackward />}
          >
            {t("common.buttons.backPage")}
          </Button>
        </div>
        <div className="mt-4">
          <Form layout="vertical" onFinish={formik.handleSubmit}>
            <Row gutter={16}>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <SelectDate
                  fieldName="paymentDate"
                  label="Sana"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <SelectCustom
                  fieldName="paymentSystemTypeId"
                  label="To'lov turi"
                  path="/manual/paymentsystemtypeselectlist"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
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
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <SelectCustom
                  fieldName="clientId"
                  label="Mijoz"
                  isOrganizationId={true}
                  path="/manual/clientselectlist"
                  disabled={
                    formik.values.paymentSystemTypeId === 1 ? true : false
                  }
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputNumberFormater
                  label="Summa"
                  fieldName="amount"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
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
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputNumberFormater
                  label="Kurs"
                  fieldName="exchangeAmount"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputText
                  label="Ma'lumot"
                  fieldName="description"
                  formik={formik}
                />
              </Col>
              {params.id && (
                <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                  <SelectCustom
                    fieldName="stateId"
                    label="Holati"
                    path="/manual/stateselectlist"
                    formik={formik}
                  />
                </Col>
              )}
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
    </Spin>
  );
};

export default PaymentClientAddEdit;
