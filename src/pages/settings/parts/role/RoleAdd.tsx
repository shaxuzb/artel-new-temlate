import MainCard from "@/components/cards/MainCard";
import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import {
  Affix,
  Button,
  Checkbox,
  Col,
  Empty,
  Form,
  Row,
  Spin,
  Switch,
} from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import * as yup from "yup";
interface ModulesData {
  stateId: unknown;
  id: number;
  code: string;
  shortName: string;
  fullName: string;
  roleModules: { moduleId?: number }[];
  modules: {
    id: number;
    code: string;
    shortName: string;
    fullName: string;
  }[];
}

const RoleAdd = () => {
  const { t } = useTranslation();
  const params = useParams();
  const sendNotification = useNotification();
  const navigate = useNavigate();
  const axiosPrivate = useAxios();
  const schemaAuth = yup.object({
    shortName: yup.string().required("Login majburiy"),
    fullName: yup.string().required("Login majburiy"),
    roleModules: yup.array().notRequired(),
    ...(params.id && {
      stateId: yup.string().required("Login majburiy"),
      id: yup.string().required("Login majburiy"),
    }),
  });
  const formik = useFormik<yup.InferType<typeof schemaAuth>>({
    initialValues: {
      fullName: "",
      shortName: "",
      roleModules: [182],
      ...(params.id && { stateId: "", id: "" }),
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = params.id
          ? await axiosPrivate.put(`/role/update`, values)
          : await axiosPrivate.post("/role/create", values);
        if (response) {
          navigate(-1);
          formik.resetForm();
          sendNotification({
            msg: "Rol muvofoqiyatli yaratildi",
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

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["roleModules"],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<ModulesData[]>(
        "/manual/modulesubgroupselectlist"
      );
      return data && data;
    },
    enabled: true,
  });

  const { data: getData, isSuccess } = useQuery({
    queryKey: ["roleModulesGet", params.id],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<ModulesData>(
        `/role/get/${params.id}`
      );
      return data && data;
    },
    enabled: !!params.id,
  });

  const handleChange = (e: number) => {
    const { roleModules } = formik.values;
    const isSelected = roleModules?.includes(e);

    const updatedModules = isSelected
      ? roleModules?.filter((item) => item !== e)
      : [...(roleModules || []), e];

    formik.setFieldValue("roleModules", updatedModules, true);
  };
  useEffect(() => {
    if (isSuccess) {
      if (getData) {
        formik.setValues({
          fullName: getData.fullName,
          shortName: getData.shortName,
          roleModules: getData.roleModules.map((item) => item.moduleId),
          id: getData.id,
          stateId: getData.stateId,
        });
      }
    }
  }, [isSuccess, data]);
  const dispatch = useAppDispatch();
      useEffect(() => {
        dispatch(setTopTitle(t("common.settings.role.title")));
      }, [dispatch, t]);
  return (
    <div>
      <Form onFinish={formik.handleSubmit} layout="vertical">
        <MainCard className="p-3">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">
              {t("common.purchase.productIncome.productAccept.title")}
            </h2>
            <Button
              type="primary"
              onClick={() => navigate(-1)}
              icon={<IoArrowBack />}
            >
              {t("common.buttons.backPage")}
            </Button>
          </div>
          <div className="mt-3">
            <Row gutter={20}>
              <Col span={8}>
                <InputText
                  label="To'liq nomi"
                  formik={formik}
                  fieldName="fullName"
                />
              </Col>
              <Col span={8}>
                <InputText
                  label="Qisqacha nomi"
                  formik={formik}
                  fieldName="shortName"
                />
              </Col>
              {params.id && (
                <Col span={8}>
                  <SelectCustom
                    label="Holati"
                    formik={formik}
                    path="manual/stateselectlist"
                    fieldName="stateId"
                  />
                </Col>
              )}
            </Row>
          </div>
        </MainCard>
        <Spin spinning={isFetching || isLoading}>
          <div className="mt-5">
            {data && data.length > 0 ? (
              <MainCard className="flex flex-col gap-4 p-3">
                {data.map((module) => (
                  <MainCard className="px-3 !bg-secondary">
                    <Row className="items-center">
                      <Col span={10}>
                        <div>
                          <div className="flex items-start gap-3">
                            <Checkbox
                              checked={module.modules.every((id) =>
                                formik.values.roleModules?.includes(id.id)
                              )}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                const currentModules =
                                  formik.values.roleModules || [];

                                const newModules = checked
                                  ? Array.from(
                                      new Set([
                                        ...currentModules,
                                        ...module.modules.map((id) => id.id),
                                      ])
                                    )
                                  : currentModules.filter(
                                      (id) =>
                                        !module.modules
                                          .map((id) => id.id)
                                          .includes(id)
                                    );

                                formik.setFieldValue("roleModules", newModules);
                              }}
                              className="!mt-1"
                            />
                            <div>
                              <h2 className="text-lg">{module.fullName}</h2>
                              <div className="text-xs mt-1">{module.code}</div>
                            </div>
                          </div>
                        </div>
                      </Col>
                      <Col span={14}>
                        <div className="flex justify-between items-center flex-wrap gap-7">
                          {module.modules.map((item) => (
                            <label
                              htmlFor="check"
                              className="flex flex-col justify-center text-nowrap items-center gap-1 my-2"
                            >
                              {item.shortName}
                              <Switch
                                checked={
                                  !!formik.values.roleModules?.find(
                                    (id) => id === item.id
                                  )
                                }
                                onChange={() => {
                                  handleChange(item.id);
                                }}
                              />
                              <span className="text-xs">{item.code}</span>
                            </label>
                          ))}
                        </div>
                      </Col>
                    </Row>
                  </MainCard>
                ))}
                <Affix offsetBottom={10}>
                  <div className="flex justify-end items-center">
                    <Button
                      type="primary"
                      loading={formik.isSubmitting}
                      htmlType="submit"
                      style={{
                        width: 140,
                      }}
                    >
                      {t("Saqlash")}
                    </Button>
                  </div>
                </Affix>
              </MainCard>
            ) : (
              <MainCard className="py-6">
                <Empty />
              </MainCard>
            )}
          </div>
        </Spin>
      </Form>
    </div>
  );
};

export default RoleAdd;
