import { DatePicker } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const DateFilter = () => {
  const formatDate = "YYYY-MM-DD";
  const [value, setValue] = useState<Dayjs | null>(dayjs());
  const [searchParams, setSearchParams] = useSearchParams();

  const handleChangeDate = (date: Dayjs | null) => {
    setValue(date);

    const newParams = new URLSearchParams(searchParams.toString());

    if (date) {
      newParams.set("choosedDate", date.format(formatDate));
    } else {
      newParams.delete("choosedDate");
    }

    setSearchParams(newParams,{replace: true});
  };

  useEffect(() => {
    const choosedDate = searchParams.get("choosedDate");

    if (choosedDate) {
      setValue(dayjs(choosedDate));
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
        picker="date"
        showNow
        onChange={handleChangeDate}
        name="datepicker"
      />
    </div>
  );
};

export default DateFilter;
