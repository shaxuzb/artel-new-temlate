import useAxios from "@/hooks/useAxios";
import { FieldProps, SelectData } from "@/interface/interface";
import { useQuery } from "@tanstack/react-query";
import { Form, FormProps, Select } from "antd";
import { FormikProps } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";

interface SelectCustomProps {
  label?: string;
  formik: FormikProps<FieldProps> | any;
  fieldName: string;
  regionFieldName: string;
  getFieldName?: string | null;
  path: string;
  disabled?: boolean;
  marginBottom?: string;
}

const DistrictSelect: React.FC<SelectCustomProps> = (props) => {
  const { t } = useTranslation();
  const axiosPrivate = useAxios();
  const {
    label = "",
    formik,
    fieldName = "",
    getFieldName = null,
    path,
    regionFieldName,
    disabled = false,
  } = props;
  const { data, isFetching, isLoading } = useQuery({
    queryKey: [fieldName, formik.values[regionFieldName]],
    queryFn: async () => {
      const response = await axiosPrivate.get<SelectData[]>(path, {
        params: {
          regionId: formik.values[regionFieldName],
        },
      });
      return response && response.data;
    },
    enabled: !!formik.values[regionFieldName],
  });
  
  return (
    <Form.Item<FormProps>
      className="!flex !flex-col"
      label={label === "" ? false : t(label)}
      validateStatus={
        formik.touched[fieldName] && formik.errors[fieldName] ? "error" : ""
      }
      help={formik.touched[fieldName] && formik.errors[fieldName]}
      rules={[{ required: true, message: "Please input your password!" }]}
    >
      <Select
        value={formik.values[fieldName]}
        loading={isFetching || isLoading}
        onSelect={(event, selectValue) => {
          let value = event;
          if (getFieldName) {
            formik.setFieldValue(getFieldName, selectValue.label, true);
          }
          formik.setFieldValue(fieldName, value, true);
        }}
        placeholder={t(label)}
        options={data?.map((item) => ({
          value: item.id,
          label: item.name,
        }))}
        className={`${disabled ? "disabled" : ""} mono`}
        style={{
          backgroundColor: "transparent",
          height: "38px",
        }}
      />
    </Form.Item>
  );
};

export default DistrictSelect;
