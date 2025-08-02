import { Button, Col, Form, Row } from "antd";
import { FaBackward } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import * as yup from "yup";
import { useFormik } from "formik";
import ProdcutAcceptTable from "../components/ProductAcceptTable";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import {
  ProductAcceptedData,
  ProductAcceptMainData,
} from "@/interface/interface";
import useAxios from "@/hooks/useAxios";
import { useQuery } from "@tanstack/react-query";
import SelectCustom from "@/components/fields/SelectCustom";
import SelectDate from "@/components/fields/SelectDate";
import dayjs from "dayjs";
import useLocalStorage from "@/hooks/useLocalStorage";
import { AxiosError } from "axios";
import useNotification from "@/hooks/useNotification";
import MainCard from "@/components/cards/MainCard";
import BarcodeScannerOptimized from "../components/BarcodeScannerOptimized";
import { useAppSelector } from "@/store/hooks";
import NonSerialTable from "../components/NonSerialTable";
const schemaAuth = yup.object({
  counterPartyId: yup.string().required("Login majburiy"),
  arrivalDate: yup.string().required("Kodni kiriting"),
  comeDocId: yup.string().required("Kodni kiriting"),
  productTables: yup.array().required("Kodni kiriting"),
  warehouseId: yup.number().required(),
});

const ProductAccept = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const params = useParams();
  const sendNotification = useNotification();
  const [customData, setCustomData] = useLocalStorage<ProductAcceptedData[]>(
    `shopProduct${params.shopId}`,
    []
  );
  const [nonSerialData, setNonSearialData] = useLocalStorage<
    ProductAcceptedData[]
  >(`nonSearialData${params.shopId}`, []);
  const [accepting, setAccepting] = useState(false);
  const navigate = useNavigate();
  const axiosPrivate = useAxios();
  const formik = useFormik<yup.InferType<typeof schemaAuth>>({
    initialValues: {
      counterPartyId: "",
      arrivalDate: "",
      comeDocId: params.shopId || "",
      productTables: [],
      warehouseId: Number(warehouseId),
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.post(
          "/purchase/create",
          values
        );
        if (response) {
          formik.resetForm();
          localStorage.removeItem(`shopProduct${params.shopId}`);
          localStorage.removeItem(`nonSearialData${params.shopId}`);
          navigate(-1);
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

  const handleScan = (code: string) => {
    const product = customData.find((p) => p.customSearialNumber === code);
    if (!product) return console.warn("Topilmadi: ", code);
    const filteredSabCode = sapCodes.find(
      (item: any) => item.sapCode === product.sapCode
    );
    setCustomData((prev) => {
      const exists = prev.find((p) => p.customSearialNumber === code);
      if (exists) {
        return prev.map((p) =>
          p.customSearialNumber === code
            ? {
                ...p,
                serialNumber: code,
                statusId: 2,
                productId: filteredSabCode.id,
                productName: p.name,
              }
            : p
        );
      }
      return prev; // Ensure an array is always returned
    });
  };
  const { data, isLoading, isFetching, isSuccess } = useQuery({
    queryKey: ["OrderProducts", params.shopId],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<ProductAcceptMainData>(
        `/comeproduct/get/${params.shopId}`
      );
      return data && data;
    },
    enabled: !!params.shopId,
  });
  useEffect(() => {
    if (data && customData.length < 1 && isSuccess) {
      setCustomData(
        data.comeProductTables
          .filter(
            (item) =>
              item.sapCode !== " " &&
              item.sapCode !== null &&
              item.sapCode !== ""
          )
          .map((item, index) => ({
            ...item,
            indexId: index + 1,
            counterPartyId: data.counterPartyId ?? 0,
            statusId: 1,
            serialNumber: "",
            customSearialNumber: item.serialNumber,
          }))
      );
    }
    if (data && nonSerialData.length < 1 && isSuccess) {
      const filteredData = groupProducts(
        data.comeProductTables
          .filter(
            (item) =>
              item.sapCode === " " ||
              item.sapCode === null ||
              item.sapCode === ""
          )
          .map((item) => ({
            ...item,
            quantity: 0,
            productId: null,
            statusId: 1,
          }))
      );
      setNonSearialData(filteredData);
    }
  }, [data, isSuccess]);

  useEffect(() => {
    if (isSuccess) {
      if (data) {
        formik.setFieldValue("productTables", customData, true);
        formik.setFieldValue("nonSerialProducts", nonSerialData, true);
        formik.setFieldValue("warehouseId", warehouseId, true);
        if (!formik.values.arrivalDate) {
          formik.setFieldValue(
            "arrivalDate",
            dayjs(data.docDate).format("YYYY-MM-DDTHH:mm"),
            true
          );
        }
        if (!formik.values.counterPartyId) {
          formik.setFieldValue("counterPartyId", data.counterPartyId, true);
        }
      }
    }
  }, [
    formik.values.productTables,
    formik.values.arrivalDate,
    formik.values.counterPartyId,
    customData,
    nonSerialData,
    isSuccess,
    warehouseId,
    data,
  ]);
  const groupProducts = (
    data: ProductAcceptedData[]
  ): ProductAcceptedData[] => {
    const map = new Map<string, ProductAcceptedData>();

    for (const item of data) {
      if (map.has(item.name)) {
        map.get(item.name)!.quantity += 1;
      } else {
        map.set(item.name, { ...item, quantity: 1 });
      }
    }

    return Array.from(map.values());
  };

  function acceptAll() {
    let index = 0;
    setAccepting(true);
    const notFinished = customData.filter((p) => p.serialNumber === "");
    const updatedData = [...customData];
    const interval = setInterval(() => {
      if (index >= notFinished.length) {
        clearInterval(interval);
        alert("Hammasi qabul qilindi ✅");
        setAccepting(false);
        return;
      }

      const productToUpdate = notFinished[index];

      const realIndex = updatedData.findIndex(
        (p) => p.id === productToUpdate.id
      );
      if (realIndex !== -1) {
        const filteredSabCode = sapCodes.find(
          (item: any) => item.sapCode === updatedData[realIndex].sapCode
        );
        const updatedProduct = {
          ...updatedData[realIndex],
          statusId: 2,
          productId: filteredSabCode.id,
          productName: updatedData[realIndex].name,
          serialNumber: updatedData[realIndex].customSearialNumber,
        };
        updatedData[realIndex] = updatedProduct;

        setCustomData([...updatedData]);
      }

      index++;
    }, 400);
  }
  const { data: sapCodes, refetch: sapCodeRefetch } = useQuery({
    queryKey: ["subcode"],
    queryFn: async () => {
      const { data } = await axiosPrivate.get("/manual/productselectlist");
      return data && data;
    },
    enabled: true,
  });
  return (
    <div className="">
      <MainCard className="p-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg text-color-base font-semibold">
            {t("common.purchase.productIncome.productAccept.title")}
          </h2>
          <Button
            type="primary"
            onClick={() => navigate(-1)}
            icon={<FaBackward />}
          >
            {t("common.buttons.backPage")}
          </Button>
        </div>
        <div className="pt-3">
          <Form layout="vertical" onFinish={formik.handleSubmit}>
            <Row gutter={12}>
              <Col span={8}>
                <SelectCustom
                  path="/manual/counterpartyselectlist"
                  label="Yetkazib beruvchi"
                  fieldName="counterPartyId"
                  formik={formik}
                />
              </Col>
              <Col span={8}>
                <SelectDate
                  fieldName="arrivalDate"
                  label="Sana"
                  formik={formik}
                />
              </Col>
              <Col span={8}>
                <div className="h-full flex justify-end items-center">
                  <Button
                    type="primary"
                    loading={formik.isSubmitting}
                    htmlType="submit"
                    disabled={
                      nonSerialData.length > 0
                        ? nonSerialData.find((item) => item.productId !== null)
                          ? false
                          : true
                        : false
                    }
                  >
                    {t("common.buttons.accept")}
                  </Button>
                </div>
              </Col>
            </Row>
          </Form>
        </div>
      </MainCard>
      {nonSerialData.length > 0 && (
        <div className="w-full bg-white rounded-lg mt-4 relative">
          <NonSerialTable data={nonSerialData} setData={setNonSearialData} />
        </div>
      )}
      <div className="w-full bg-white rounded-lg mt-4 relative">
        <BarcodeScannerOptimized onScan={(barCode) => handleScan(barCode)} />
        <ProdcutAcceptTable
          accepting={accepting}
          acceptAll={() => acceptAll()}
          data={customData}
          loading={isLoading || isFetching}
          onHandleScan={(e) => handleScan(e)}
          sapCodes={sapCodes}
          sapCodeRefetch={sapCodeRefetch}
        />
      </div>
    </div>
  );
};

export default ProductAccept;
