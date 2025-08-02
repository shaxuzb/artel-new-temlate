import { InputNumber } from "antd";
import { useState, useEffect, FC } from "react";
import { useSearchParams } from "react-router-dom";
interface ClientFilterProps {
  clear?: boolean;
  getFirst?: boolean;
}
const PercentFilter: FC<ClientFilterProps> = () => {
  const [value, setValue] = useState<string>();
  const [searchParams, setSearchParams] = useSearchParams();
  const handleChange = (inputValue: string | number | null) => {
    const valueStr = inputValue === null ? "" : String(inputValue);
    setValue(valueStr);
    if (valueStr === "") {
      searchParams.delete("percentage");
    }
  };

  useEffect(() => {
    const newParams = new URLSearchParams(searchParams.toString());
    const valueInterval = setTimeout(() => {
      if (value) {
        newParams.set("percentage", value);
      } else {
        setValue(searchParams.get("percentage") || "");
      }
      setSearchParams(newParams, { replace: true });
    }, 500);
    return () => {
      clearTimeout(valueInterval);
    };
  }, [value, searchParams]);
  return (
    <div className="flex flex-col gap-1 relative">
      <label
        className="absolute z-10 text-[12px] font-semibold -top-[8px] left-2 bg-card-base text-color-base  px-1"
        htmlFor="number"
      >
        Foizni tanlang
      </label>
      <InputNumber
        value={value}
        min="1"
        id="number"
        name="number"
        onChange={handleChange}
        className="!w-full h-[32px] [&_input]:!h-[32px]"
      />
    </div>
  );
};

export default PercentFilter;
