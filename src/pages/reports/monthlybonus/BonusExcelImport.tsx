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
interface initialValues {
  bonusName: string;
  startDate: string;
  endDate: string;
  tables: ExcelDataType[];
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
interface ExcelDataType {
  indexId: number;
  sapCode: string;
  standardDiscount: number;
  extraDiscount: number;
  productId?: number | null;
}

const BonusExcelImport = () => {
  const { t } = useTranslation();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const navigate = useNavigate();
  const [excelData, setExcelData] = useState<ExcelDataType[]>([]);
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const { height } = useWindowSize();
  const [foundedSapCodes, setFoundedSapCodes] = useState<number>(0);
  const [selectBoxOptions, setSelectBoxOptions] = useState<selectBoxOptions[]>([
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
  ]);
  const tableColumnLabels: TableColumnType<ExcelDataType>[] = [
    {
      dataIndex: "indexId",
      title: "T/r",
      width: 50,
      align: "center",
      render: (value: any) => <LineClampCell text={value} />,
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
              icon={<IoCloseCircleOutline className="-translate-y-[1px]" />}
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
      dataIndex: "standardDiscount",
      title: "Standart bonus",
      width: 150,
      align: "center",
      render: (value: any) => <LineClampCell text={value} />,
    },
    {
      dataIndex: "extraDiscount",
      title: "Extra bonus",
      width: 150,
      align: "center",
      render: (value: any) => <LineClampCell text={value} />,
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
  const { data, isLoading, isFetching, isSuccess } = useQuery({
    queryKey: ["subcodeBonus", formik.values.counterPartyId],
    queryFn: async () => {
      const { data } = await axiosPrivate.get("/manual/productselectlist", {
        params: {
          counterPartyId: formik.values.counterPartyId,
        },
      });
      return data && data;
    },
    enabled: !!formik.values.counterPartyId,
  });
  useEffect(() => {
    if (isSuccess && data && formik.values.tables.length > 0) {
      const updated = formik.values.tables.map((item) => {
        const found = data.find((d: any) => d.sapCode === item.sapCode);
        return {
          ...item,
          productId: found ? found.id : null,
        };
      });
      formik.setFieldValue("tables", updated, true);
    }
  }, [data, isSuccess, excelData]);

  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
    if (formik.values.tables.length === 0) {
      formik.setFieldValue("tables", excelData, true);
    }
  }, [excelData, warehouseId, formik.values.tables]);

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
  }, [
    foundedSapCodes,
    formik.values.tables,
    formik.values.counterPartyId,
    data,
  ]);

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
                  label="Sanani tanlang"
                  placeholder="Boshlanish sanasi,Tugash sanasi"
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
                    disabled={
                      formik.values.tables.length === 0 || foundedSapCodes >0
                        ? true
                        : false
                    }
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
              scroll={{ y: height - 320, x: "max-content" }}
              pagination={false}
            />
          </MainCard>
        )}
      </Form>
    </div>
  );
};

export default BonusExcelImport;
