// import useAxios from "@/hooks/useAxios";
import { FieldProps } from "@/interface/interface";
// import { useQuery } from "@tanstack/react-query";
import { DatePicker, Form, FormProps } from "antd";
import dayjs from "dayjs";
import { FormikProps } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";

interface SelectFromToDateProps {
  label?: string;
  placeholder?: string;
  formik: FormikProps<FieldProps> | any;
  fieldName: string;
  disabled?: boolean;
  marginBottom?: string;
}

const SelectFromToDate: React.FC<SelectFromToDateProps> = (props) => {
  const { t } = useTranslation();
  const dateFormat = "YYYY-MM-DDTHH:mm";
  const today = dayjs();
  // const axiosPrivate = useAxios();
  const {
    label = "",
    placeholder = "",
    formik,
    fieldName = "",
    disabled = false,
  } = props;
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
        formik.touched[fieldName.split(",")[0]] &&
        formik.errors[fieldName.split(",")[0]]
          ? "error"
          : ""
      }
      help={
        formik.touched[fieldName.split(",")[0]] &&
        formik.errors[fieldName.split(",")[0]]
      }
      rules={[{ required: true, message: "Please input your password!" }]}
    >
      <DatePicker.RangePicker
        value={
          formik.values[fieldName.split(",")[0]]
            ? [
                dayjs(formik.values[fieldName.split(",")[0]]),
                dayjs(formik.values[fieldName.split(",")[1]]),
              ]
            : null
        }
        format={"DD.MM.YYYY"}
        allowClear={false}
        onChange={(event) => {
          let valueFirst = dayjs(event ? event[0] : "")
            .set("hour", today.hour())
            .set("minute", today.minute())
            .format(dateFormat);
          let valueSecond = dayjs(event ? event[1] : "")
            .set("hour", today.hour())
            .set("minute", today.minute())
            .format(dateFormat);
          formik.setFieldValue(fieldName.split(",")[0], valueFirst, true);
          formik.setFieldValue(fieldName.split(",")[1], valueSecond, true);
        }}
        placeholder={[t(placeholder.split(",")[0]), t(placeholder.split(",")[1])]}
        className={`${disabled ? "disabled" : ""} mono !w-full`}
        style={{
          backgroundColor: "transparent",
          height: "38px",
        }}
      />
    </Form.Item>
  );
};

export default SelectFromToDate;
