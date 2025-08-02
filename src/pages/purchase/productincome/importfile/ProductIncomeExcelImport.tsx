import MainCard from "@/components/cards/MainCard";
import ExcelImportFile from "@/components/excelimport/ExcelImportFile";
import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import SelectFromToDate from "@/components/fields/SelectFromToDate";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import useWindowSize from "@/hooks/useWindowSize";
import { selectBoxOptions } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Col, Form, Row, Table, TableColumnType, Tag } from "antd";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IoArrowBack, IoCloseCircleOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import ProductCreateModal from "../components/ProductCreateModal";
interface initialValues {
  bonusName: string;
  startDate: string;
  endDate: string;
  tables: ExcelDataProductIncomeType[];
  warehouseId?: number;
  counterPartyId: number | null;
}
const validationSchema = yup.object<initialValues>({
  bonusName: yup.string().required("asd"),
  tables: yup.array().min(1, "asd"),
  startDate: yup.string().required("asd"),
  endDate: yup.string().required("asd"),
  counterPartyId: yup.number().required("sadasd"),
});
export interface ExcelDataProductIncomeType {
  indexId: number;
  product: string;
  name: string;
  sapCode: string;
  standardDiscount: number;
  extraDiscount: number;
  counterPartyId: number | null;
  productId?: number | null;
}

const ProductIncomeExcelImport = () => {
  const { t } = useTranslation();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const navigate = useNavigate();
  const [excelData, setExcelData] = useState<ExcelDataProductIncomeType[]>([]);
  const axiosPrivate = useAxios();
  const [productWithCount, _] = useState(true);
  const [modal, setModal] = useState(false);
  const [modalData, setModalData] = useState<ExcelDataProductIncomeType | null>(
    null
  );
  const sendNotification = useNotification();
  const { height } = useWindowSize();
  const [foundedSapCodes, setFoundedSapCodes] = useState<number>(0);
  const [selectBoxOptions, setSelectBoxOptions] = useState<selectBoxOptions[]>(
    productWithCount
      ? [
          {
            label: "Mahsulot nomi",
            code: "product",
            disabled: false,
          },
          {
            label: "Narxi",
            code: "price",
            disabled: false,
          },
          {
            label: "Miqdori",
            code: "quantity",
            disabled: false,
          },
        ]
      : [
          {
            label: "Sab kod",
            code: "sapCode",
            disabled: false,
          },
          {
            label: "Standart bonus",
            code: "standardDiscount",
            disabled: false,
          },
          {
            label: "Extra bonus",
            code: "extraDiscount",
            disabled: false,
          },
        ]
  );
  const tableColumnLabels: TableColumnType<ExcelDataProductIncomeType>[] =
    productWithCount
      ? [
          {
            dataIndex: "indexId",
            title: "T/r",
            width: 50,
            align: "center",
            render: (value: any) => <LineClampCell text={value} />,
          },
          {
            dataIndex: "product",
            title: "Mahsulot nomi",
            width: 200,
          },
          {
            dataIndex: "sapCode",
            title: "Sab kodi",
            width: 200,
            align: "center",
            render: (value, record) => {
              const found = data?.find(
                (item: any) => item.name === record.product
              );
              return found ? (
                value
              ) : (
                <div className="flex items-center justify-center">
                  <Tag
                    icon={
                      <IoCloseCircleOutline className="-translate-y-[1px]" />
                    }
                    className="!flex items-center justify-center gap-1 leading-0 cursor-pointer w-[200px]"
                    color="error"
                    onClick={() => {
                      setModal(!modal);
                      setModalData({
                        ...record,
                        name: record.product,
                        counterPartyId: formik.values.counterPartyId,
                      });
                    }}
                  >
                    {value}
                  </Tag>
                </div>
              );
            },
          },
          {
            dataIndex: "price",
            title: "Narxi",
            width: 150,
            align: "center",
            render: (value: any) => numberSpacing(value) + " $",
          },
          {
            dataIndex: "quantity",
            title: "Miqdori",
            width: 150,
            align: "center",
            render: (value: any) => numberSpacing(value),
          },
        ]
      : [
          {
            dataIndex: "indexId",
            title: "T/r",
            width: 50,
            align: "center",
            render: (value: any) => <LineClampCell text={value} />,
          },
          {
            dataIndex: "product",
            title: "Mahsulot nomi",
            width: 200,
          },
          {
            dataIndex: "sapCode",
            title: "Sab kodi",
            width: 200,
            align: "center",
            render: (value, record) => {
              return record.productId ? (
                value
              ) : (
                <div className="flex items-center justify-center">
                  <Tag
                    icon={
                      <IoCloseCircleOutline className="-translate-y-[1px]" />
                    }
                    className="!flex items-center justify-center gap-1 leading-0 cursor-pointer w-[200px]"
                    color="error"
                    onClick={() => {
                      // setModal(!modal);
                      // setModalData(record);
                    }}
                  >
                    {value}
                  </Tag>
                </div>
              );
            },
          },
          {
            dataIndex: "price",
            title: "Narxi",
            width: 150,
            align: "center",
            render: (value: any) => <LineClampCell text={value} />,
          },
          {
            dataIndex: "quantity",
            title: "Miqdori",
            width: 150,
            align: "center",
            render: (value: any) => numberSpacing(value),
          },
        ];

  const formik = useFormik<initialValues>({
    initialValues: {
      bonusName: "",
      tables: excelData,
      counterPartyId: null,

      warehouseId: warehouseId ?? undefined,
      startDate: dayjs().startOf("month").format("YYYY-MM-DDTHH:mm"),
      endDate: dayjs().endOf("month").format("YYYY-MM-DDTHH:mm"),
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.post(
          "/productbonusbycategory/create",
          values
        );
        if (response) {
          navigate(-1);
          formik.resetForm();
          sendNotification({
            msg: "Bonus muvaffaqiyatli qo'shildi",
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
  const { data, isLoading, isFetching, isSuccess, refetch } = useQuery({
    queryKey: ["subcodeProductIncome"],
    queryFn: async () => {
      const { data } = await axiosPrivate.get("/manual/productselectlist");
      return data && data;
    },
    enabled: true,
  });
  useEffect(() => {
    if (isSuccess && data && excelData.length > 0) {
      const updated = excelData.map((item) => {
        const found = productWithCount
          ? data.find((d: any) => d.name === item.product)
          : data.find((d: any) => d.sapCode === item.sapCode);
        return {
          ...item,
          ...(productWithCount && {
            sapCode: found ? found.sapCode : generateUniqueSAPCode(14),
          }),
          productId: found ? found.id : null,
        };
      });
      formik.setFieldValue("tables", updated, true);
    }
  }, [data, isSuccess, excelData]);

  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [excelData, warehouseId]);

  const handleDeleteSapCodes = () => {
    const filteredData = formik.values.tables.filter((item) => item.productId);
    formik.setFieldValue("tables", filteredData, true);
    setFoundedSapCodes(0);
    sendNotification({
      msg: "Topilmagan sab kodlar o'chirildi",
      variant: "success",
    });
  };
  useEffect(() => {
    if (formik.values.tables.find((item) => item.productId)) {
      const filteredData = formik.values.tables.filter(
        (item) => !item.productId
      );
      setFoundedSapCodes(filteredData.length);
    }
  }, [foundedSapCodes, formik.values.tables, data]);
  function generateUniqueSAPCode(length = 14) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    const used = new Set();

    while (code.length < length) {
      const char = chars.charAt(Math.floor(Math.random() * chars.length));
      if (!used.has(char)) {
        code += char;
        used.add(char);
      }
    }

    return code;
  }
  return (
    <div>
      <Form onFinish={formik.handleSubmit} layout="vertical">
        <MainCard className="p-3">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">
              {t("common.purchase.productIncome.productAccept.title")}
            </h2>
            <Button
              type="text"
              onClick={() => navigate(-1)}
              icon={<IoArrowBack />}
            >
              {t("common.buttons.backPage")}
            </Button>
          </div>
          <div className="mt-3">
            <Row gutter={20}>
              <Col span={6}>
                <InputText
                  label="Bonus nomi"
                  formik={formik}
                  fieldName="bonusName"
                />
              </Col>
              <Col span={6}>
                <SelectFromToDate
                  label="Boshlanish sanasi,Tugash sanasi"
                  formik={formik}
                  fieldName="startDate,endDate"
                />
              </Col>
              <Col span={6}>
                <SelectCustom
                  fieldName="counterPartyId"
                  label="Yetkazib beruvchi turi"
                  path="/manual/counterpartyselectlist"
                  formik={formik}
                />
              </Col>
              <Col span={6}>
                <div className="h-full flex justify-end items-center">
                  <Button
                    type="primary"
                    loading={formik.isSubmitting}
                    htmlType="submit"
                  >
                    {t("common.buttons.accept")}
                  </Button>
                </div>
              </Col>
            </Row>
          </div>
        </MainCard>
        <div className="flex justify-between items-center">
          <ExcelImportFile
            disabled={!formik.values.counterPartyId}
            selectBoxOptions={selectBoxOptions}
            setSelectBoxOptions={setSelectBoxOptions}
            excelData={excelData}
            setData={setExcelData}
          />
          {excelData.length > 0 && (
            <Button
              type="primary"
              className="mt-3"
              htmlType="button"
              danger
              onClick={handleDeleteSapCodes}
              icon={<div>{foundedSapCodes}</div>}
              disabled={isLoading || isFetching || foundedSapCodes === 0}
            >
              Topilmagan sab kodlarni o'chirish
            </Button>
          )}
        </div>
        {excelData.length > 0 && (
          <MainCard className="rounded-lg relative">
            <Table
              loading={isLoading || isFetching}
              columns={tableColumnLabels}
              dataSource={formik.values.tables?.map((item, index) => ({
                ...item,
                indexId: index + 1,
                key: index + 1,
              }))}
              virtual
              scroll={{ y: height - 320 }}
              pagination={false}
            />
          </MainCard>
        )}
        {modal && (
          <ProductCreateModal
            open={modal}
            setOpen={setModal}
            editData={modalData}
            setEditData={setModalData}
            refetch={refetch}
          />
        )}
      </Form>
    </div>
  );
};

export default ProductIncomeExcelImport;
