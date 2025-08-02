import useAxios from "@/hooks/useAxios";
import { SelectData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Select } from "antd";
import { useState, useEffect, FC } from "react";
import { useSearchParams } from "react-router-dom";
interface ClientFilterProps {
  clear?: boolean;
  getDebtClients?: boolean;
  getFirst?: boolean;
}
const ClientFilter: FC<ClientFilterProps> = (props) => {
  const { clear = true, getFirst = false, getDebtClients = false } = props;
  const [value, setValue] = useState<number | null>();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const [searchParams, setSearchParams] = useSearchParams();
  const axiosPrivate = useAxios();
  const handleChange = (e: number | null) => {
    setValue(e);

    const newParams = new URLSearchParams(searchParams.toString());

    if (e) {
      newParams.set("clientId", e.toString());
    } else {
      newParams.delete("clientId");
    }

    setSearchParams(newParams, { replace: true });
  };

  useEffect(() => {
    const paramQuery = searchParams.get("clientId");

    if (paramQuery) {
      setValue(+paramQuery);
    }
    const newParams = new URLSearchParams(searchParams.toString());
    if (value) {
      newParams.set("clientId", value.toString());
      setSearchParams(newParams, { replace: true });
    } else {
      newParams.delete("clientId");
      setSearchParams(newParams, { replace: true });
    }
  }, [searchParams, setSearchParams, value]);
  const { data, isPending, isFetching, isLoading, isSuccess } = useQuery({
    queryKey: ["clientFilterFilter", warehouseId],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<SelectData[]>(
        `manual/clientselectlist`,
        {
          params: {
            warehouseId: warehouseId,
            isPossibleBorrow: getDebtClients,
          },
        }
      );
      return data && data;
    },

    retry: false,
  });
  useEffect(() => {
    if (isSuccess) {
      const firstValue = data?.[0]?.id;
      if (firstValue) {
        if (getFirst && !searchParams.get("clientId")) {
          setValue(firstValue);
        }
      } else {
        setValue(null);
        searchParams.delete("clientId");
        setSearchParams(searchParams, { replace: true });
      }
    }
  }, [isSuccess, getFirst, data, warehouseId]);
  return (
    <div className="flex flex-col gap-1 relative">
      <label
        className="absolute z-10 text-[12px] font-semibold -top-[8px] left-2 bg-card-base text-color-base  px-1"
        htmlFor="datepicker"
      >
        Mijozni tanlang
      </label>
      <Select
        loading={isPending || isFetching || isLoading}
        value={value}
        allowClear={clear}
        onSelect={handleChange}
        options={data?.map((item) => ({
          value: item.id,
          label: item.name,
        }))}
      />
    </div>
  );
};

export default ClientFilter;
