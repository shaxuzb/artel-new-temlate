import useAxios from "@/hooks/useAxios";
import { SelectData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Input, Modal, Select } from "antd";
import { FormikProps } from "formik";
import { Fragment, useRef, useState } from "react";
import { FaDeleteLeft } from "react-icons/fa6";
import { NumericFormat } from "react-number-format";
interface ModalCalculatePriceProps {
  titleModal: string;
  fieldName: string;
  formik: FormikProps<any>;
  totalAmount: boolean;
  paymentSystemTypeId: number;
  totalCount: string;
  disabled?: boolean;
}
const MAX_SUM = 1000000000;

const ModalCalculatePrice: React.FC<ModalCalculatePriceProps> = ({
  titleModal = "",
  totalCount,
  paymentSystemTypeId,
  formik,
  disabled = false,
  totalAmount = true,
}) => {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const axiosPrivate = useAxios();
  const [currencyId, setCurrencyId] = useState(1);
  const warehouseId = useAppSelector((state) => state.warehouse);

  const [value, setValue] = useState<string>("0");
  const { data } = useQuery({
    queryKey: ["bankSelect", warehouseId],
    queryFn: async () => {
      const response = await axiosPrivate.get<SelectData[]>(
        "manual/bankselectlist",
        {
          params: {
            warehouseId: warehouseId,
          },
        }
      );
      return response && response.data;
    },
    enabled: (paymentSystemTypeId === 1 || paymentSystemTypeId === 3) && true,
  });
  const handeChange = (e: number) => {
    const numberedValue = e.toString().split(" ").join("").split(" ").join("");
    if (numberedValue === "0") {
      setValue(numberedValue);
    } else {
      setValue(numberedValue);
    }
  };
  const handleAdd = (num: string) => {
    let newValue = value;

    if (newValue === "0" && /^[1-9]$/.test(num)) {
      newValue = num;
    } else if ((num === "00" || num === "000") && /\d$/.test(newValue)) {
      newValue += num;
    } else if (/^[0-9.]$/.test(num)) {
      if (num === "." && newValue.includes(".")) return;
      newValue += num;
    }

    const [_, decimalPart = ""] = newValue.split(".");
    if (decimalPart.length > 5) return;

    const numericValue = parseFloat(newValue.replace(/\s/g, "")) || 0;
    if (numericValue > MAX_SUM) {
      setValue(MAX_SUM.toString());
    } else {
      setValue(newValue);
    }
  };
  const handleRemovePaymentType = (id: number) => {
    const filterItem = formik.values.payments?.filter(
      (item: any) =>
        item.paymentSystemTypeId !== id || item.currencyId !== currencyId
    );

    formik.setFieldValue("payments", filterItem, true);
  };
  const handleDelete = () => {
    if (value) {
      setValue((prev) => prev.toString().slice(0, -1));
    }
  };
  const handleClear = () => {
    setValue("");
  };
  const handleSubmit = () => {
    const numberedValue = value
      .toString()
      .split(" ")
      .join("")
      .split(" ")
      .join("");
    if (numberedValue === "" || numberedValue === "0") {
      setOpen(false);
      return handleRemovePaymentType(paymentSystemTypeId);
    }

    const newPayment = {
      paymentSystemTypeId: paymentSystemTypeId,
      amount: parseInt(numberedValue),
      currencyId: currencyId,
      name: titleModal,
      ...((paymentSystemTypeId === 1 || paymentSystemTypeId === 3) && {
        bankId: data?.[0]?.id,
      }),
    };
    const existingPayments = [...formik.values.payments];
    const existingIndex = existingPayments.findIndex(
      (payment) =>
        payment.paymentSystemTypeId === paymentSystemTypeId &&
        payment.currencyId === currencyId
    );
    if (existingIndex !== -1) {
      existingPayments[existingIndex] = {
        ...existingPayments[existingIndex],
        amount: newPayment.amount,
        currencyId: currencyId,
        name: titleModal,
        ...((paymentSystemTypeId === 1 || paymentSystemTypeId === 3) && {
          bankId: data?.[0]?.id,
        }),
      };
    } else {
      existingPayments.push(newPayment);
    }
    setValue("");
    formik.setFieldValue("payments", existingPayments, true);
    setOpen(false);
  };

  // useEffect(() => {
  //   const findedItem = formik.values.payments.find(
  //     (item: any) =>
  //       item.paymentSystemTypeId === paymentSystemTypeId &&
  //       item.currencyId === currencyId
  //   );
  //   if (inputRef && inputRef.current) {
  //     inputRef.current?.focus();
  //   }
  //   // if (findedItem) {
  //   //   setValue(findedItem.amount);
  //   //   setCurrencyId(findedItem.currencyId);
  //   // } else {
  //   //   if (+totalCount.toString().split(",").join("") > 0) {
  //   //     setValue(totalCount.toString().split(",").join(""));
  //   //   } else {
  //   //     setValue("0");
  //   //   }
  //   // }
  // }, [formik.values, open, currencyId]);
  return (
    <Fragment>
      <Button
        disabled={disabled}
        onClick={() => setOpen(!open)}
        variant="outlined"
        className="border bg-transparent w-full hover:bg-ring/5 hover:border-ring/20 py-4"
      >
        {titleModal}
      </Button>
      <Modal
        width={320}
        footer={false}
        title={titleModal}
        open={open}
        onCancel={() => setOpen(!open)}
      >
        <form action="" className="!select-none">
          <div className="flex gap-3">
            <NumericFormat
              value={value}
              getInputRef={inputRef}
              onChange={(e: any) => {
                let newValue = e.target.value;
                if (newValue.startsWith("0") && !/^\d+$/.test(newValue)) {
                  return (newValue = newValue.replace(/^0+/, ""));
                }
                handeChange(newValue);
              }}
              customInput={Input}
              min={1}
              max={9}
              autoFocus={true}
              thousandsGroupStyle="thousand"
              decimalScale={5}
              allowLeadingZeros={true}
              fixedDecimalScale={false}
              thousandSeparator=" "
              isAllowed={(values: any) => {
                if (!values.value) return true;
                const { value } = values;
                if (!/^\d*\.?\d*$/.test(value)) return false;

                if (/^0\d/.test(value)) return false;

                const parts = value.split(".");
                if (parts[1] && parts[1].length > 5) return false;

                const floatValue = parseFloat(value);
                return floatValue <= 10000000000;
              }}
              className="flex h-9 w-full rounded-md border border-[#c8c9cb] bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
            />
            <Select
              value={currencyId}
              onSelect={(e) => {
                setCurrencyId(e);
                setValue("0");
              }}
              disabled={paymentSystemTypeId !== 2}
              style={{
                backgroundColor: "transparent",
                height: "38px",
              }}
              options={[
                {
                  label: "UZS",
                  value: 1,
                },
                {
                  label: "USD",
                  value: 2,
                },
              ]}
            />
            {/* <Select defaultValue="USD">
              <SelectTrigger className="w-132">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="!w-32 max-w-32">
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="USZ">UZS</SelectItem>
              </SelectContent>
            </Select> */}
          </div>
          {totalAmount && (
            <div className="flex justify-between items-center pt-2">
              <span>Qaytim:</span>
              <span>
                {titleModal}{" "}
                {Number(totalCount) - Number(value) < 0
                  ? numberSpacing(Math.abs(Number(totalCount) - Number(value)))
                  : 0}{" "}
                UZS
              </span>
            </div>
          )}
          <div className="pt-3 grid gap-2 grid-cols-3">
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("1")}
            >
              1
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("2")}
            >
              2
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("3")}
            >
              3
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("4")}
            >
              4
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("5")}
            >
              5
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("6")}
            >
              6
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("7")}
            >
              7
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("8")}
            >
              8
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("9")}
            >
              9
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("0")}
            >
              0
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd(".")}
            >
              .
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleDelete()}
            >
              <FaDeleteLeft />
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("000")}
            >
              000
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleAdd("00")}
            >
              00
            </Button>
            <Button
              htmlType="button"
              className="!py-6 !active:bg-slate-400/5 !shadow-black/10 !shadow-md"
              variant="outlined"
              onClick={() => handleClear()}
            >
              C
            </Button>
          </div>
          <div className="mt-3">
            <Button
              htmlType="button"
              type="primary"
              onClick={handleSubmit}
              className="!w-full !py-5"
            >
              Yakunlash
            </Button>
          </div>
        </form>
      </Modal>
    </Fragment>
  );
};

export default ModalCalculatePrice;
