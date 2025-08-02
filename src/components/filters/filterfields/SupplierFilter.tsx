import useAxios from "@/hooks/useAxios";
import { SelectData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Select } from "antd";
import { useState, useEffect, FC } from "react";
import { useSearchParams } from "react-router-dom";
interface SupplierFilterProps {
  clear?: boolean;
  getFirst?: boolean;
  isWarehouse?: boolean;
}
const SupplierFilter: FC<SupplierFilterProps> = (props) => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { clear = true, getFirst = false, isWarehouse = true } = props;
  const [value, setValue] = useState<number | null>();
  const [searchParams, setSearchParams] = useSearchParams();
  const axiosPrivate = useAxios();
  const handleChange = (e: number | null) => {
    setValue(e);

    const newParams = new URLSearchParams(searchParams.toString());

    if (e) {
      newParams.set("counterPartyId", e.toString());
    } else {
      newParams.delete("counterPartyId");
    }

    setSearchParams(newParams, { replace: true });
  };

  useEffect(() => {
    const paramQuery = searchParams.get("counterPartyId");

    if (paramQuery) {
      setValue(+paramQuery);
    }
    if (value) {
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.set("counterPartyId", value.toString());
      setSearchParams(newParams, { replace: true });
    }
  }, [searchParams, setSearchParams, value]);
  const { data, isPending, isFetching, isLoading, isSuccess } = useQuery({
    queryKey: ["counterPartyFilter", warehouseId],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<SelectData[]>(
        `manual/counterpartyselectlist`,
        {
          params: {
            ...(isWarehouse && { warehouseId: warehouseId }),
          },
        }
      );
      return data && data;
    },
  });
  useEffect(() => {
    if (getFirst && isSuccess && !searchParams.get("counterPartyId")) {
      const firstValue = data?.[0]?.id || null;
      setValue(firstValue);
      // const newParams = new URLSearchParams(searchParams.toString());
      // if (firstValue) {
      //   newParams.set("counterPartyId", firstValue.toString());
      // } else {
      //   newParams.delete("counterPartyId");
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
        Yetkazib beruvchini tanlang
      </label>
      <Select
        loading={isPending || isFetching || isLoading}
        value={value}
        allowClear={clear}
        onClear={() => {
          setValue(null);
          searchParams.delete("counterPartyId");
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

export default SupplierFilter;
