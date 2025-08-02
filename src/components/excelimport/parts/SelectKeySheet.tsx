import { selectBoxOptions } from "@/interface/interface";
import { Select, TableColumnType } from "antd";
import { FC, useState } from "react";

interface SelectKeySheetProps {
  selectBoxOptions: selectBoxOptions[];
  handleChangeSelectBox: (value: string, type: string) => void;
  column: TableColumnType<any>;
  handleClearSelectBox: (value: string) => void;
}
const SelectKeySheet: FC<SelectKeySheetProps> = (props) => {
  const {
    selectBoxOptions,
    handleChangeSelectBox,
    handleClearSelectBox,
    column,
  } = props;
  const [value, setValue] = useState("");
  return (
    <Select
      size="large"
      value={value}
      placeholder="Kalitni tanlang"
      allowClear
      style={{ width: 200 }}
      onClear={() => {
        handleClearSelectBox(
          selectBoxOptions.find((item) => item.code === value)?.code || ""
        );
        setValue("");
      }}
      options={selectBoxOptions.map((option) => ({
        label: option.label,
        value: option.code,
        disabled: option.disabled,
      }))}
      onSelect={(value) => {
        setValue(value);
        handleChangeSelectBox(value, column.dataIndex as string);
      }}
    />
  );
};

export default SelectKeySheet;
