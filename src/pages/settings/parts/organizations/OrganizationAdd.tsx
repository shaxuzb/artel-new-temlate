import MainCard from "@/components/cards/MainCard";
import DistrictSelect from "@/components/fields/DistrictSelect";
import InputPhoneNumber from "@/components/fields/InputPhoneNumber";
import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { OrganizationData } from "@/interface/interface";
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
interface initialValuesType {
  regionId: number | null;
  districtId: number | null;
  fullName: string;
  shortName: string;
  inn: string;
  address: string;
  directorId: null | number;
  phoneNumber: string;
  code: string;
  stateId?: number | null;
  id?: number | null;
}
const OrganizationAdd = () => {
  const { t } = useTranslation();
  const params = useParams();
  const navigate = useNavigate();
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const schemaAuth = yup.object({
    regionId: yup.number().required("Login majburiy"),
    districtId: yup.number().required("Login majburiy"),
    fullName: yup.string().required("Login majburiy"),
    shortName: yup.string().required("Login majburiy"),
    inn: yup.string().notRequired(),
    address: yup.string().notRequired(),
    directorId: yup.number().notRequired(),
    phoneNumber: yup.string().required("Login majburiy"),
    code: yup.string().required("Login majburiy"),
    // comment: id
    //   ? yup.string().required("Uzgartirish sababi")
    //   : yup.string().notRequired(),
  });
  const formik = useFormik<initialValuesType>({
    initialValues: {
      regionId: null,
      districtId: null,
      fullName: "",
      shortName: "",
      inn: "",
      phoneNumber: "",
      address: "",
      directorId: null,
      code: "",
      ...(params.id && { stateId: null, id: null }),
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = params.id
          ? await axiosPrivate.put(`/organization/update`, values)
          : await axiosPrivate.post("/organization/create", values);
        if (response) {
          navigate(-1);
          formik.resetForm();
          sendNotification({
            msg: params.id
              ? "Tashkilot muvofoqiyatli o'zgartirildi"
              : "Tashkilot muvofoqiyatli yaratildi",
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
    queryKey: ["supplierPaymentGet", params.id],
    queryFn: async (): Promise<OrganizationData> => {
      const response = await axiosPrivate.get<OrganizationData>(
        `/organization/get/${params.id}`
      );
      return response.data;
    },

    enabled: !!params.id,
  });
  useEffect(() => {
    if (isSuccess) {
      if (data) {
        formik.setValues({
          regionId: data.regionId,
          districtId: data.districtId,
          fullName: data.fullName,
          shortName: data.shortName,
          inn: data.inn,
          address: data.address,
          directorId: data.directorId,
          phoneNumber: data.phoneNumber,
          code: data.code,
          id: data.id,
          stateId: data.stateId,
        });
      }
    }
  }, [isSuccess, data]);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.organization.title")));
  }, [dispatch, t]);
  return (
    <Spin spinning={isLoading || isFetching}>
      <MainCard className="p-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            {params.id
              ? t("Tashkilotni o'zgartirish")
              : t("Tashkilot yaratish")}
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
                <InputText
                  label="Tashkilot qisqa nomi"
                  fieldName="shortName"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputText
                  label="Tashkilot tuliq nomi"
                  fieldName="fullName"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputText label="INN" fieldName="inn" formik={formik} />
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
                <InputText label="Manzil" fieldName="address" formik={formik} />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputPhoneNumber
                  label="Aloqa nomeri"
                  fieldName="phoneNumber"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <SelectCustom
                  label="Direktor"
                  fieldName="directorId"
                   path="/manual/directorselectlist"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputText
                  label="Tashkilot kodi"
                  fieldName="code"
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

export default OrganizationAdd;
