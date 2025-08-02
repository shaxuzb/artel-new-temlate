import useAxios from "@/hooks/useAxios";
import { SelectData } from "@/interface/interface";
import { useQuery } from "@tanstack/react-query";
import { Select } from "antd";
import { useState, useEffect, FC } from "react";
import { useSearchParams } from "react-router-dom";
interface FilterProps {
  clear?: boolean;
  getFirst?: boolean;
}
const PaymentSystemTypeFilter: FC<FilterProps> = (props) => {
  const { clear = true, getFirst = false } = props;
  const [value, setValue] = useState<number | null>();
  const [searchParams, setSearchParams] = useSearchParams();
  const axiosPrivate = useAxios();
  const handleChange = (e: number | null) => {
    setValue(e);

    const newParams = new URLSearchParams(searchParams.toString());

    if (e) {
      newParams.set("paymentSystemTypeId", e.toString());
    } else {
      newParams.delete("paymentSystemTypeId");
    }

    setSearchParams(newParams, { replace: true });
  };

  useEffect(() => {
    const paramQuery = searchParams.get("paymentSystemTypeId");

    if (paramQuery) {
      setValue(+paramQuery);
    }
    if (value) {
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.set("bankId", value.toString());
      setSearchParams(newParams, { replace: true });
    }
  }, [searchParams, setSearchParams, value]);
  const { data, isPending, isFetching, isLoading, isSuccess } = useQuery({
    queryKey: ["cashboxFilter"],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<SelectData[]>(
        `manual/paymentsystemtypeselectlist`
      );
      return data && data;
    },
  });
  useEffect(() => {
    if (getFirst && isSuccess && !searchParams.get("paymentSystemTypeId")) {
      const firstValue = data?.[0]?.id || null;
      setValue(firstValue);
      // const newParams = new URLSearchParams(searchParams.toString());
      // if (firstValue) {
      //   newParams.set("bankId", firstValue.toString());
      // } else {
      //   newParams.delete("bankId");
      // }
      // setSearchParams(newParams, { replace: true });
    }
  }, [isSuccess, getFirst, data]);
  return (
    <div className="flex flex-col gap-1 relative">
      <label
        className="absolute z-10 text-[12px] font-semibold bg-card-base text-color-base -top-[8px] left-2 px-1"
        htmlFor="datepicker"
      >
        To'lov turini tanlang
      </label>
      <Select
        loading={isPending || isFetching || isLoading}
        value={value}
        allowClear={clear}
        onClear={() => {
          setValue(null);
          searchParams.delete("paymentSystemTypeId");
          setSearchParams(searchParams, { replace: true });
        }}
        onSelect={handleChange}
        options={data?.map((item) => ({
          value: item.id,
          label: item.name,
        }))}
      />
    </div>
  );
};

export default PaymentSystemTypeFilter;
