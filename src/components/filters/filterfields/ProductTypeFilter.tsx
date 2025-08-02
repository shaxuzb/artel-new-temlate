import useAxios from "@/hooks/useAxios";
import { SelectData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Select } from "antd";
import { useState, useEffect, FC } from "react";
import { useSearchParams } from "react-router-dom";
interface ProductTypeFilterProps {
  isWarehouse?: boolean;
}
const ProductTypeFilter: FC<ProductTypeFilterProps> = (props) => {
  const { isWarehouse = true } = props;
  const [value, setValue] = useState<number | null>();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const [searchParams, setSearchParams] = useSearchParams();
  const axiosPrivate = useAxios();
  const handleChange = (e: number | null) => {
    setValue(e);

    const newParams = new URLSearchParams(searchParams.toString());

    if (e) {
      newParams.set("productTypeId", e.toString());
    } else {
      newParams.delete("productTypeId");
    }

    setSearchParams(newParams, { replace: true });
  };

  useEffect(() => {
    const paramQuery = searchParams.get("productTypeId");

    if (paramQuery) {
      setValue(+paramQuery);
    }
  }, []);
  const { data, isPending, isFetching, isLoading } = useQuery({
    queryKey: ["productTypeFilter", warehouseId],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<SelectData[]>(
        `manual/producttypeselectlistdto`,
        {
          params: {
            ...(isWarehouse && { warehouseId: warehouseId }),
          },
        }
      );
      return data && data;
    },
  });
  // useEffect(() => {
  //   const newParams = new URLSearchParams(searchParams.toString());
  //   if (isSuccess) {
  //     newParams.set("counterPartyId", data[0].id.toString());
  //     setSearchParams(newParams, { replace: true });
  //   }
  // }, [isSuccess]);
  return (
    <div className="flex flex-col gap-1 relative">
      <label
        className="absolute z-10 text-[12px] font-semibold -top-[8px] left-2 bg-card-base text-color-base  px-1"
        htmlFor="datepicker"
      >
        Mahsulot turini tanlang
      </label>
      <Select
        loading={isPending || isFetching || isLoading}
        value={value}
        allowClear
        onChange={handleChange}
        options={data?.map((item) => ({
          value: item.id,
          label: item.name,
        }))}
      />
    </div>
  );
};

export default ProductTypeFilter;
