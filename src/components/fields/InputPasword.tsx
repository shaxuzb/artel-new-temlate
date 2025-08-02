import { FieldProps } from "@/interface/interface";
import { Form, FormProps, Input } from "antd";
import { FormikProps } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";

interface inputProps {
  label?: string;
  formik: FormikProps<FieldProps> | any;
  fieldName: string;
  disabled?: boolean;
  marginBottom?: string;
}

const InputPasword: React.FC<inputProps> = (props) => {
  const { t } = useTranslation();
  const {
    label = "",
    formik,
    fieldName = "",
    disabled = false,
  } = props;
  return (
    <Form.Item<FormProps>
      className="!flex !flex-col"
      
      label={label === "" ? false : t(label)}
      validateStatus={formik.touched[fieldName] && formik.errors[fieldName] ? "error" : ""}
      help={formik.touched[fieldName] && formik.errors[fieldName]}
      rules={[{ required: true, message: 'Please input your password!' }]}
    >
      <Input.Password
        value={formik.values[fieldName]}
        onChange={(event) => {
          let value = event.target.value;
          formik.setFieldValue(fieldName, value, true);
        }}
        name={fieldName}
        type="text"
        placeholder={t(label)}
        className={`${disabled ? "disabled" : ""} mono`}
        style={{
          backgroundColor: "transparent",
          height: "38px",
          padding: "0px 10px",
        }}
      />
    </Form.Item>
  );
};

export default InputPasword;
