import { DatePicker } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { ValueDate } from "rc-picker/lib/interface";
import {
  NoUndefinedRangeValueType,
  RangeValueType,
} from "rc-picker/lib/PickerInput/RangePicker";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const StartEndDateFilter = () => {
  const formatDate = "YYYY-MM-DD";
  const [value, setValue] = useState<NoUndefinedRangeValueType<Dayjs> | null>([
    dayjs().startOf("month"),
    dayjs().endOf("month"),
  ]);
  const [searchParams, setSearchParams] = useSearchParams();

  const handleChangeDate = (dates: NoUndefinedRangeValueType<Dayjs> | null) => {
    setValue(dates);

    const newParams = new URLSearchParams(searchParams.toString());

    if (dates && dates[0] && dates[1]) {
      newParams.set("startDate", dates[0].format(formatDate));
      newParams.set("endDate", dates[1].format(formatDate));
    } else {
      newParams.delete("startDate");
      newParams.delete("endDate");
    }

    setSearchParams(newParams,{replace: true});
  };

  useEffect(() => {
    const start = searchParams.get("startDate");
    const end = searchParams.get("endDate");

    if (start && end) {
      setValue([dayjs(start), dayjs(end)]);
    }
  }, []);

  const rangePresets: ValueDate<RangeValueType<dayjs.Dayjs>>[] | undefined = [
    {
      label: "Bugun",
      value: () => [dayjs(), dayjs()],
    },
    {
      label: "Shu oy",
      value: () => [dayjs().startOf("month"), dayjs()],
    },
    {
      label: "O'tkan oy",
      value: () => [
        dayjs().add(-1, "M").startOf("month"),
        dayjs().add(-1, "M").endOf("month"),
      ],
    },
    {
      label: "O'tkan uch oy",
      value: () => [dayjs().add(-90, "d"), dayjs()],
    },
  ];

  return (
    <div className="flex flex-col gap-1 relative">
      <label
        className="absolute z-10 text-[12px] font-semibold -top-[8px] left-2 bg-card-base text-color-base  px-1"
        htmlFor="datepicker"
      >
        Sanani tanlang
      </label>
      <DatePicker.RangePicker
        value={value}
        presets={rangePresets}
        showNow
        onChange={handleChangeDate}
        name="datepicker"
      />
    </div>
  );
};

export default StartEndDateFilter;
