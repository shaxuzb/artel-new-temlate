import BackButton from "@/components/actions/BackButton";
import MainCard from "@/components/cards/MainCard";
import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { useAppSelector } from "@/store/hooks";
import { Button, Col, Form, Row } from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import * as yup from "yup";
import ProductTypeTable from "../../components/ProductTypeTable";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ProductTypeChildrenData,
  ProductTypeData,
} from "@/interface/interface";
interface initialValuesTypes {
  name: string;
  description: string | null;
  products: ProductTypeChildrenData[];
  warehouseId: number;
  counterPartyId: number;
  stateId?: number | null;
  id?: number | null;
}
const ProductAddEdit = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const axiosPrivate = useAxios();
  const navigate = useNavigate();
  const sendNotification = useNotification();
  const params = useParams();
  const [productAddModal, setProductAddModal] = useState<boolean>(false);
  const schemaAuth = yup.object({
    name: yup.string().required("Kodni kiriting"),
    description: yup.string().notRequired(),
    products: yup.array().required("Kodni kiriting"),
    warehouseId: yup.number().required(),
    counterPartyId: yup.number().required(),
    ...(params.id && {
      stateId: yup.string().required("Login majburiy"),
      id: yup.string().required("Login majburiy"),
    }),
  });
  const formik = useFormik<initialValuesTypes>({
    initialValues: {
      name: "",
      description: "",
      counterPartyId: Number(warehouseId),
      products: [],
      warehouseId: Number(warehouseId),
      ...(params.id && { stateId: null, id: null }),
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = params.id
          ? await axiosPrivate.put("/producttype/update", values)
          : await axiosPrivate.post("/producttype/create", values);
        if (response) {
          formik.resetForm();
          navigate(-1);
          refetch();
        }
      } catch (err: unknown) {
        if (err instanceof AxiosError) {
          sendNotification({
            msg: err.response?.data.detail || err.message,
            variant: "error",
          });
        }
      }
    },
  });
  const {
    data: getData,
    isSuccess,
    refetch,
  } = useQuery({
    queryKey: ["roleModulesGet", params.id],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<ProductTypeData>(
        `/producttype/get/${params.id}`
      );
      return data && data;
    },
    enabled: !!params.id,
  });
  useEffect(() => {
    if (isSuccess) {
      if (getData) {
        formik.setValues({
          name: getData.name,
          products: getData.products.map((item) => ({
            ...item,
            idIndex: item.id,
          })),
          counterPartyId: Number(warehouseId),
          description: getData.description,
          id: getData.id,
          stateId: getData.stateId,
          warehouseId: Number(warehouseId),
        });
      }
    }
  }, [isSuccess, getData]);
  return (
    <div>
      {" "}
      <MainCard className="p-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            {params.id ? t("Mahsulotni o'zgartrish") : t("Mahsulotni yaratish")}
          </h2>
          <BackButton />
        </div>
        <div className="pt-3">
          <Form layout="vertical" onFinish={formik.handleSubmit}>
            <Row gutter={12}>
              <Col span={8}>
                <InputText label="Nomi" fieldName="name" formik={formik} />
              </Col>
              <Col span={8}>
                <InputText
                  label="Ma'lumot"
                  fieldName="description"
                  formik={formik}
                />
              </Col>
              <Col span={8}>
                <SelectCustom
                  path="/manual/counterpartyselectlist"
                  label="Yetkazib beruvchi"
                  fieldName="counterPartyId"
                  formik={formik}
                />
              </Col>
              {params.id && (
                <Col span={8}>
                  <SelectCustom
                    path="/manual/stateselectlist"
                    label="Holati"
                    fieldName="stateId"
                    formik={formik}
                  />
                </Col>
              )}
            </Row>
            <div className="flex justify-end items-center mt-4">
              <Button
                type="primary"
                loading={formik.isSubmitting}
                htmlType="submit"
              >
                {t("Saqlash")}
              </Button>
            </div>
          </Form>
        </div>
      </MainCard>
      <MainCard className="mt-5 p-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            {t("Mahsulot turini qo'shish")}
          </h2>
          <div className="h-full flex justify-end items-center">
            <Button
              type="default"
              htmlType="button"
              onClick={() => setProductAddModal(!productAddModal)}
            >
              {t("Yaratish")}
            </Button>
          </div>
        </div>
        <ProductTypeTable
          formik={formik}
          fieldName="products"
          openEditModal={productAddModal}
          setOpenEditModal={setProductAddModal}
          tableData={formik.values.products}
        />
      </MainCard>
    </div>
  );
};

export default ProductAddEdit;
