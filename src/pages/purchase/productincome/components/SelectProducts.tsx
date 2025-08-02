import { useQuery } from "@tanstack/react-query";
import { Cascader, CascaderProps } from "antd";
import { FC, useEffect, useState } from "react";
import { ProductAcceptedData, SelectData } from "@/interface/interface";
import useAxios from "@/hooks/useAxios";

interface OptionType {
  loading: boolean;
  value: number;
  label: string;
  isLeaf?: boolean;
  children?: OptionType[];
}
interface SelectProductProps {
  setTableData: React.Dispatch<React.SetStateAction<ProductAcceptedData[]>>;
  record: ProductAcceptedData;
}
const SelectProducts: FC<SelectProductProps> = ({ setTableData, record }) => {
  const [options, setOptions] = useState<OptionType[]>([]);
  const axiosPrivate = useAxios();
  // 1. Fetch /api/producttypes
  const { data, isLoading, isSuccess } = useQuery({
    queryKey: ["product-typesSelectList"],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<SelectData[]>(
        "/manual/producttypeselectlist"
      );
      return data && data;
    },
  });

  // 2. loadData - mahsulotlarni yuklash
  const loadData: CascaderProps<OptionType>["loadData"] = async (
    selectedOptions
  ) => {
    const targetOption = selectedOptions[selectedOptions.length - 1];
    targetOption.loading = true;

    const res = await axiosPrivate.get<SelectData[]>(
      `/manual/productselectlist?productTypeId=${targetOption.value}`
    );
    const products = res.data.map((product: any) => ({
      value: product.id,
      label: product.name,
      isLeaf: true,
      loading: false,
    }));

    targetOption.children = products;
    targetOption.loading = false;
    setOptions([...options]);
  };

  // 3. onChange - tanlaganda id olish
  const handleChange = (value: (string | number)[]) => {
    const lastSelectedId = Number(value[value.length - 1]);
    setTableData((prev) =>
      prev.map((item) =>
        item.name === record.name
          ? { ...item, productId: lastSelectedId }
          : item
      )
    );
  };
  useEffect(() => {
    if (isSuccess) {
      if (data) {
        const formatted = data.map((item: any) => ({
          value: item.id,
          label: item.name,
          isLeaf: false,
          loading: false,
        }));
        setOptions(formatted);
      }
    }
  }, [isSuccess]);
  return (
    <Cascader
      value={record.productId ? [41, record.productId] : undefined}
      options={options}
      loadData={loadData}
      onClear={() => {
        setTableData((prev) =>
          prev.map((item) =>
            item.name === record.name ? { ...item, productId: null } : item
          )
        );
      }}
      onChange={handleChange}
      placeholder="Mahsulotno tanlang"
      loading={isLoading}
    />
  );
};

export default SelectProducts;
