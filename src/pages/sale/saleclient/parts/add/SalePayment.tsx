import { useFormik } from "formik";
import SearchClientSelect from "../../components/SearchClientSelect";
import * as yup from "yup";
import { FC, useEffect, useMemo, useState } from "react";
import { ProductSaleScannedData } from "@/interface/interface";
import useAxios from "@/hooks/useAxios";
import { numberSpacing } from "@/utils/utils";
import { Button, Form } from "antd";
import ModalCalculatePrice from "../../components/ModalCalculatePrice";
import { MdOutlineRemoveCircle } from "react-icons/md";
import FinishSaleModal from "../../components/FinishSaleModal";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import useNotification from "@/hooks/useNotification";
import { AxiosError } from "axios";

interface SalePaymentProps {
  scannedData: ProductSaleScannedData[];
  setScannedData: React.Dispatch<
    React.SetStateAction<ProductSaleScannedData[]>
  >;
  setGetPayments: React.Dispatch<React.SetStateAction<any[]>>;
}
interface FormikInitialValues {
  clientId: number | null;
  clientName: string;
  isBorrow: boolean;
  employeeId: number | null;
  tables: ProductSaleScannedData[];
  description: string;
  payments: {
    paymentSystemTypeId: number;
    amount: number;
    currencyId: number | null;
    name: string;
  }[];
}
const SalePayment: FC<SalePaymentProps> = (props) => {
  const [isDebt, setIsDebt] = useState(false);
  const warehouseId = useAppSelector((state) => state.warehouse);
  const exchangeRate = useAppSelector((state) => state.exchangeRate);
  const { scannedData, setScannedData, setGetPayments } = props;
  const [finish, setFinish] = useState(false);
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const navigate = useNavigate();

  const validateSchemePrice = yup.object({
    clientId: yup.number().required("Mijoz ID majburiy"),
    clientName: yup.string().notRequired(),
    isBorrow: yup.boolean().notRequired(),
    description: yup.string().notRequired(),
    employeeId: yup.number().required("Hodim ID majburiy"),
    tables: yup
      .array()
      .min(1, "Tovarlar ro'yxati bo'sh bo'lishi mumkin emas")
      .required("Tovarlar majburiy"),
    payments: isDebt
      ? yup.array().notRequired()
      : yup
          .array()
          .min(1, "To'lovlar ro'yxati bo'sh bo'lishi mumkin emas")
          .of(
            yup.object({
              paymentSystemTypeId: yup
                .number()
                .required("To'lov tizimi turi ID majburiy"),
              amount: yup.number().required("To'lov summasi majburiy"),
              currencyId: yup.number().nullable().notRequired(),
              name: yup.string().notRequired(),
            })
          ),
  });
  const initialValues: FormikInitialValues = useMemo(() => {
    const saved = localStorage.getItem(`sale-form-data${warehouseId}`);
    if (saved) {
      return JSON.parse(saved);
    } else {
      return {
        clientId: null,
        clientName: "",
        isBorrow: false,
        employeeId: null,
        description:"",
        tables: [],
        payments: [],
      };
    }
  }, []);

  const formik = useFormik<FormikInitialValues>({
    initialValues: initialValues,
    validationSchema: validateSchemePrice,
    onSubmit: async (values) => {
      try {
        const { data } = await axiosPrivate.post("/sale/create", values);
        localStorage.removeItem(`sale-form-data${warehouseId}`);
        localStorage.removeItem(`scannedDatas${warehouseId}`);
        if (data) {
          formik.resetForm();
          sendNotification({
            msg: `${values.clientName}ga muvofoqiyatli sotuv qilindi`,
            variant: "success",
          });
          setScannedData([]);
          setFinish(!finish);
          navigate(-1);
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
  const handleRemovePaymentType = (id: number, currencyId: number) => {
    const filterItem = formik.values.payments?.filter(
      (item) =>
        item.paymentSystemTypeId !== id || item.currencyId !== currencyId
    );
    formik.setFieldValue("payments", filterItem, true);
  };
  const totalAmountPayment = () => {
    return (
      formik.values.payments?.reduce(
        (total: number, transaction: any) =>
          total +
          parseInt(
            transaction.currencyId === 1
              ? transaction.amount
              : (transaction.amount ?? 0) * (exchangeRate ?? 0)
          ),
        0
      ) ?? 0
    );
  };
  const totalAllPrice = () => {
    return (
      scannedData?.reduce(
        (total: number, transaction) =>
          total + parseInt(String(transaction.soldPrice ?? 0)),
        0
      ) ?? 0
    );
  };
  const calculatedPrice = (): string => {
    const numberPrice = totalAllPrice() - totalAmountPayment();
    return numberPrice.toString();
  };
  const discoundCalculate = () => {
    return scannedData?.reduce(
      (total: number, transaction) =>
        total + parseInt(String(transaction.salePrice - transaction.soldPrice)),
      0
    );
  };
  useEffect(() => {
    formik.setFieldValue("tables", scannedData, true);
    formik.setFieldValue("warehouseId", warehouseId, true);
    setGetPayments(formik.values.payments);
  }, [
    formik.values.tables,
    formik.values.payments,
    scannedData,
    warehouseId,
  ]);
  useEffect(() => {
    localStorage.setItem(
      `sale-form-data${warehouseId}`,
      JSON.stringify(formik.values)
    );
  }, [formik.values]);
  return (
    <Form onFinish={formik.handleSubmit} className="h-full">
      <div className="flex flex-col justify-between content-between h-full">
        <div>
          <div className="w-full relative">
            <SearchClientSelect
              formik={formik}
              fieldName="clientId"
              borrowField="isBorrow"
              label="Mijoz ismi yoki telefon raqami"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 mt-3">
            <div className="bg-secondary p-2 flex flex-col gap-1 rounded-lg">
              <span className="text-xs text-[rgb(139,138,139)]">Jami:</span>
              <span className="text-sm">
                {numberSpacing(totalAllPrice())} UZS
              </span>
            </div>
            <div className="bg-secondary p-2 flex flex-col gap-1 rounded-lg">
              <span className="text-xs text-[#8b8a8b]">Qoldiq:</span>
              <span className="text-sm">
                {numberSpacing(+calculatedPrice())} UZS
              </span>
            </div>
          </div>
          <div className="mt-3">
            <div className="flex flex-col gap-1 pb-2">
              {formik.values.payments?.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div>{item.name}</div>
                  <div className="flex items-center gap-2">
                    <div>
                      {numberSpacing(item.amount)}{" "}
                      {item.currencyId === 1 ? "UZS" : "$"}
                      {/* {item.currencyId === 2 && (
                        <span className="text-xs">
                          ({numberSpacing(item.amount * (exchangeRate ?? 1))}{" "}
                          UZS)
                        </span>
                      )} */}
                    </div>
                    <Button
                      type="text"
                      className="p-0 text-red-500 text-2xl h-auto"
                      onClick={() => {
                        handleRemovePaymentType(
                          item.paymentSystemTypeId,
                          item.currencyId ?? 1
                        );
                      }}
                      icon={<MdOutlineRemoveCircle fontSize="30px" />}
                    />
                  </div>
                </div>
              ))}
            </div>
            {Number(discoundCalculate()) > 0 && (
              <div className="flex justify-between items-center border-t border-t-red-400 pt-2">
                <div>Chegirma</div>
                <div className="flex items-center gap-2">
                  <div>{numberSpacing(discoundCalculate())} UZS</div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div>
          <div className="grid grid-cols-3 gap-3">
            <ModalCalculatePrice
              titleModal="Ko'chirma"
              fieldName="transfer"
              formik={formik}
              totalCount={calculatedPrice()}
              totalAmount={true}
              paymentSystemTypeId={1}
            />
            <ModalCalculatePrice
              titleModal="Naqd"
              fieldName="Naqd"
              formik={formik}
              totalCount={calculatedPrice()}
              totalAmount={true}
              paymentSystemTypeId={2}
            />
            <ModalCalculatePrice
              titleModal="Terminal"
              fieldName="terminal"
              formik={formik}
              totalCount={calculatedPrice()}
              totalAmount={true}
              paymentSystemTypeId={3}
            />
          </div>
          <div className="grid grid-cols-2 mt-5">
            <Button
              variant="outlined"
              disabled
              className=" w-full !py-5 !rounded-sm !rounded-s-3xl"
            >
              Muddatli to'lov
            </Button>
            <Button
              variant="outlined"
              type={isDebt ? "primary" : "default"}
              className=" w-full !py-5 !rounded-sm !rounded-e-3xl"
              disabled={formik.values.isBorrow ? false : true}
              onClick={() => {
                setIsDebt(!isDebt);
              }}
            >
              Qarz
            </Button>
          </div>
          <div className="mt-7 bg-secondary rounded-3xl">
            <Button
              htmlType="button"
              onClick={() => setFinish(!finish)}
              disabled={!isDebt && (+calculatedPrice() < 1 ? false : true)}
              type="primary"
              className="w-full !py-5 !rounded-3xl"
            >
              Yankunlash
            </Button>
          </div>
        </div>
      </div>
      <FinishSaleModal
        formik={formik}
        fieldName="employeeId"
        open={finish}
        setOpen={setFinish}
      />
    </Form>
  );
};

export default SalePayment;
