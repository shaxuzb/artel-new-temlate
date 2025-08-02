// import useAxios from "@/hooks/useAxios";
import { FieldProps } from "@/interface/interface";
// import { useQuery } from "@tanstack/react-query";
import { DatePicker, Form, FormProps } from "antd";
import dayjs from "dayjs";
import { FormikProps } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";

interface SelectDateProps {
  label?: string;
  formik: FormikProps<FieldProps> | any;
  fieldName: string;
  disabled?: boolean;
  marginBottom?: string;
}

const SelectDate: React.FC<SelectDateProps> = (props) => {
  const { t } = useTranslation();
  const dateFormat = "YYYY-MM-DDTHH:mm";
  const today = dayjs();
  // const axiosPrivate = useAxios();
  const { label = "", formik, fieldName = "", disabled = false } = props;
  // const { data, isFetching, isLoading } = useQuery({
  //   queryKey: [fieldName],
  //   queryFn: async () => {
  //     const response = await axiosPrivate.get<SelectData[]>(path);
  //     return response && response.data;
  //   },
  // });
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
      <DatePicker
        value={
          formik.values[fieldName] ? dayjs(formik.values[fieldName]) : null
        }
        format={"DD.MM.YYYY"}
        onChange={(event) => {
          let value = event
            ? dayjs(event)
                .set("hour", today.hour())
                .set("minute", today.minute())
                .format(dateFormat)
            : "";
          formik.setFieldValue(fieldName, value, true);
        }}
        placeholder={t(label)}
        className={`${disabled ? "disabled" : ""} mono !w-full`}
        style={{
          backgroundColor: "transparent",
          height: "38px",
        }}
      />
    </Form.Item>
  );
};

export default SelectDate;
