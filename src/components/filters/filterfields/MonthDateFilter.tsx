import { DatePicker } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useState, useEffect, FC } from "react";
import { useSearchParams } from "react-router-dom";
interface MonthDateFilterProps {
  customName?: string;
}
const MonthDateFilter: FC<MonthDateFilterProps> = (props) => {
  const { customName = "monthDate"} = props;
  const formatDate = "YYYY-MM";
  const [value, setValue] = useState<Dayjs | null>(dayjs().startOf("month"));
  const [searchParams, setSearchParams] = useSearchParams();

  const handleChangeDate = (date: Dayjs | null) => {
    setValue(date);

    const newParams = new URLSearchParams(searchParams.toString());

    if (date) {
      newParams.set(customName, date.format(formatDate));
    } else {
      newParams.delete(customName);
    }

    setSearchParams(newParams,{replace: true});
  };

  useEffect(() => {
    const monthDate = searchParams.get(customName);

    if (monthDate) {
      setValue(dayjs(monthDate));
    }
  }, []);

  return (
    <div className="flex flex-col gap-1 relative">
      <label
        className="absolute z-10 text-[12px] font-semibold -top-[8px] left-2 bg-card-base text-color-base  px-1"
        htmlFor="datepicker"
      >
        Sanani tanlang
      </label>
      <DatePicker
        value={value}
        picker="month"
        maxDate={dayjs()}
        showNow
        onChange={handleChangeDate}
        name="datepicker"
      />
    </div>
  );
};

export default MonthDateFilter;
