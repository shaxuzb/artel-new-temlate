import useAxios from "@/hooks/useAxios";
import { FieldProps, SelectData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Form, FormProps, Select } from "antd";
import { FormikProps } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";

interface SelectCustomProps {
  label?: string;
  formik: FormikProps<FieldProps> | any;
  fieldName: string;
  refetchSync?: string;
  getFieldName?: string | null;
  path: string;
  disabled?: boolean;
  marginBottom?: string;
  isOrganizationId?: boolean;
  isPossibleBorrow?: boolean;
}

const SelectCustom: React.FC<SelectCustomProps> = (props) => {
  const { t } = useTranslation();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const axiosPrivate = useAxios();
  const {
    label = "",
    formik,
    fieldName = "",
    isPossibleBorrow = false,
    getFieldName = null,
    refetchSync,
    path,
    isOrganizationId = false,
    disabled = false,
  } = props;
  const { data, isFetching, isLoading } = useQuery({
    queryKey: [fieldName, warehouseId, refetchSync],
    queryFn: async () => {
      const response = await axiosPrivate.get<SelectData[]>(path, {
        params: {
          ...(isOrganizationId && {
            warehouseId: warehouseId,
          }),
          ...(isPossibleBorrow  && { isPossibleBorrow: true }),
        },
      });
      return response && response.data;
    },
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
          if (formik.values.regionId && fieldName === "regionId") {
            formik.setFieldValue("districtId", null, true);
          }
          formik.setFieldValue(fieldName, value, true);
        }}
        placeholder={t(label)}
        options={data?.map((item) => ({
          value: item.id,
          label: item.name,
        }))}
        disabled={disabled}
        style={{
          backgroundColor: "transparent",
          height: "38px",
        }}
      />
    </Form.Item>
  );
};

export default SelectCustom;
