import MainCard from "@/components/cards/MainCard";
import DistrictSelect from "@/components/fields/DistrictSelect";
import InputPhoneNumber from "@/components/fields/InputPhoneNumber";
import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { SupplierData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Button, Col, Form, Row, Spin } from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FaBackward } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import * as yup from "yup";
const schemaAuth = yup.object({
  name: yup.string().required("Nomi majburiy"),
  inn: yup.string().required("INN majburiy"),
  description: yup.string().notRequired(),
  address: yup.string().notRequired(),
  phoneNumber: yup.string().required("Telefon raqami majburiy"),
  regionId: yup.number().required("Hudud majburiy"),
  districtId: yup.number().notRequired(),
  currencyId: yup.number().notRequired(),
});
interface initialValuesType {
  name: string;
  phoneNumber: string;
  inn: string;
  regionId: number | null;
  districtId: number | null;
  address: string | null;
  description: string | null;
  currencyId?: number | null;
  id?: number | null;
  stateId?: number | null;
}
const SupplierAddEdit = () => {
  const { t } = useTranslation();
  const params = useParams();
  const navigate = useNavigate();
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();

  const formik = useFormik<initialValuesType>({
    initialValues: {
      name: "",
      address: "",
      inn: "",
      phoneNumber: "",
      regionId: null,
      districtId: null,
      description: "",
      currencyId: null,
      ...(params.id && { stateId: null, id: null }),
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = params.id
          ? await axiosPrivate.put(`/counterparty/update`, values)
          : await axiosPrivate.post("/counterparty/create", values);
        if (response) {
          navigate(-1);
          formik.resetForm();
          sendNotification({
            msg: params.id
              ? "Yetkazib beruvchi muvofoqiyatli o'zgartirildi"
              : "Yetkazib beruvchi muvofoqiyatli yaratildi",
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

  const { data, isLoading, isFetching, isSuccess } = useQuery({
    queryKey: [`userGet${params.id}`, params.id],
    queryFn: async () => {
      const response = await axiosPrivate.get<SupplierData>(
        `/counterparty/get/${params.id}`
      );
      return response.data;
    },
    enabled: !!params.id,
    staleTime: 0,
  });
  useEffect(() => {
    if (isSuccess) {
      console.log(data);

      if (data) {
        formik.setValues({
          name: data.name,
          phoneNumber: data.phoneNumber,
          inn: data.inn,
          regionId: data.regionId,
          districtId: data.districtId,
          address: data.address,
          description: data.description,
          currencyId: data.currencyId,
          id: data.id,
          stateId: data.stateId,
        });
      }
    }
  }, [isSuccess, data]);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.supplier.title")));
  }, [dispatch, t]);
  return (
    <Spin spinning={isLoading || isFetching}>
      <MainCard className="p-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            {params.id
              ? t("Yetkazib beruvchini o'zgartirish")
              : t("Yetkazib beruvchi yaratish")}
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
                <InputText label="Nomi" fieldName="name" formik={formik} />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <SelectCustom
                  fieldName="regionId"
                  label="Viloyat"
                  path="/manual/regionselectlist"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <DistrictSelect
                  fieldName="districtId"
                  regionFieldName="regionId"
                  label="Tuman"
                  path="/manual/districtselectlist"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputPhoneNumber
                  label="Aloqa nomeri"
                  fieldName="phoneNumber"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputText label="INN" fieldName="inn" formik={formik} />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputText label="Manzil" fieldName="address" formik={formik} />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <SelectCustom
                  fieldName="currencyId"
                  label="Valyuta"
                  path="/manual/currencyselectlist"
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

export default SupplierAddEdit;
