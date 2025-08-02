import { Form, FormProps, Select } from "antd";
import React from "react";

interface SelectCustomProps {
  selectValue: any;
  setSelectValue?: React.Dispatch<React.SetStateAction<any>>;
  options: { name: string; id: number }[];
  formik?: any;
}

const SyncSelect: React.FC<SelectCustomProps> = (props) => {
  const { selectValue, setSelectValue, options, formik } = props;

  return (
    <Form.Item<FormProps>
      className="!flex !flex-col"
      label={"Sinxronlashuvchini tanlang"}
    >
      <Select
        value={selectValue}
        onSelect={(event) => {
          let value = event;
          setSelectValue?.(value);
          formik.setFieldValue("id", null);
          formik.setFieldValue("counterPartyId", null);
        }}
        placeholder={"Sinxronlashuvchini tanlang"}
        options={options.map((item) => ({
          value: item.id,
          label: item.name,
        }))}
        style={{
          backgroundColor: "transparent",
          height: "38px",
        }}
      />
    </Form.Item>
  );
};

export default SyncSelect;
