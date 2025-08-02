import MainCard from "@/components/cards/MainCard";
import InputPasword from "@/components/fields/InputPasword";
import InputPhoneNumber from "@/components/fields/InputPhoneNumber";
import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import SelectCustomMultiple from "@/components/fields/SelectCustomMultiple";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { UserData } from "@/interface/interface";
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
  userName: yup.string().required("Login majburiy"),
  password: yup.string().required("Parol majburiy"),
  phoneNumber: yup.string().required("Telefon raqami majburiy"),
  fullName: yup.string().required("F.I.O majburiy"),
  roleId: yup.number().nullable().required("Roli majburiy"),
  organizationIds: yup
    .array()
    .of(yup.number())
    .min(1, "Tashkilot tanlash majburiy")
    .required("Tashkilot tanlash majburiy"),
  id: yup.number().nullable(),
  stateId: yup.number().nullable(),
});
interface initialValuesType {
  userName: string;
  password: string;
  phoneNumber: string;
  fullName: string;
  roleId: number | null;
  organizationIds: number[];
  id?: number | null;
  stateId?: number | null;
}
const UserAdd = () => {
  const { t } = useTranslation();
  const params = useParams();
  const navigate = useNavigate();
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();

  const formik = useFormik<initialValuesType>({
    initialValues: {
      userName: "",
      password: "",
      phoneNumber: "",
      fullName: "",
      roleId: null,
      organizationIds: [],
      ...(params.id && { stateId: null, id: null }),
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = params.id
          ? await axiosPrivate.put(`/user/update`, values)
          : await axiosPrivate.post("/user/create", values);
        if (response) {
          navigate(-1);
          formik.resetForm();
          sendNotification({
            msg: params.id
              ? "Foydalanuvchi muvofoqiyatli o'zgartirildi"
              : "Foydalanuvchi muvofoqiyatli yaratildi",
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
      const response = await axiosPrivate.get<UserData>(
        `/user/get/${params.id}`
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
          userName: data.userName,
          password: "**",
          phoneNumber: data.phoneNumber,
          fullName: data.fullName,
          roleId: data.roleId,
          organizationIds: data.userOrganizations.map(
            (item) => item.warehouseId
          ),
          id: data.id,
          stateId: data.stateId,
        });
      }
    }
  }, [isSuccess,data]);
  const dispatch = useAppDispatch();
    useEffect(() => {
      dispatch(setTopTitle(t("common.settings.user.title")));
    }, [dispatch, t]);
  return (
    <Spin spinning={isLoading || isFetching}>
      <MainCard className="p-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            {params.id
              ? t("Foydalanuvchini o'zgartirish")
              : t("Foydalanuvchi yaratish")}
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
                <InputText label="Login" fieldName="userName" formik={formik} />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputPasword
                  label="Parol"
                  fieldName="password"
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
                <SelectCustomMultiple
                  fieldName="organizationIds"
                  label="Tashkilot"
                  path="/manual/organizationselectlist"
                  formik={formik}
                />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <InputText label="F.I.O" fieldName="fullName" formik={formik} />
              </Col>
              <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
                <SelectCustom
                  fieldName="roleId"
                  label="Roli"
                  path="/manual/roleselectlist"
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

export default UserAdd;
