import useAxios from "@/hooks/useAxios";
import { SelectData } from "@/interface/interface";
import ClientAddModal from "@/pages/settings/parts/client/ClientAddModal";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Button, Form, FormProps, Select } from "antd";
import { FieldProps, FormikProps } from "formik";
// import React from "react";
import { FC, useState } from "react";
import { FaUserPlus } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
interface SelectCustomProps {
  label?: string;
  formik: FormikProps<FieldProps> | any;
  fieldName: string;
  getFieldName?: string;
  borrowField?: string;
  disabled?: boolean;
  marginBottom?: string;
}
const SearchClientSelect: FC<SelectCustomProps> = (props) => {
  const {
    label = "",
    formik,
    fieldName = "",
    borrowField,
    getFieldName,
  } = props;
  const [clientAddModal, setAddClientModal] = useState(false);
  const warehouseId = useAppSelector((state) => state.warehouse);
  const axiosPrivate = useAxios();
  const { data, isFetching, isLoading, refetch } = useQuery({
    queryKey: ["clientsPaymentSale", warehouseId],
    queryFn: async () => {
      const response = await axiosPrivate.get<SelectData[]>(
        "manual/clientselectlist",
        {
          params: {
            warehouseId: warehouseId,
          },
        }
      );
      return response && response.data;
    },
  });
  return (
    <div className="flex w-full items-start gap-2">
      <Form.Item<FormProps>
        className="!flex !items-start !w-full !mb-0 [&>div]:!w-full"
        label={false}
        validateStatus={
          formik.touched[fieldName] && formik.errors[fieldName] ? "error" : ""
        }
        help={formik.touched[fieldName] && formik.errors[fieldName]}
      >
        <Select
          showSearch
          // labelRender={(e) =>
          //   React.isValidElement(e.label)
          //     ? e.label.props &&
          //       typeof e.label.props === "object" &&
          //       "children" in e.label.props
          //       ? Array.isArray(e.label.props.children) &&
          //         e.label.props.children[0]?.props?.children
          //       : e.label
          //     : e.label
          // }
          labelInValue={false}
          loading={isLoading || isFetching}
          prefix={<IoSearch />}
          placeholder={label}
          optionFilterProp="label"
          value={formik.values[fieldName]}
          onSelect={(event, { label, isBorrow }) => {
            let value = event;
            formik.setFieldValue(fieldName, value, true);
            formik.setFieldValue(borrowField, isBorrow, true);
            formik.setFieldValue(getFieldName, label, true);
          }}
          options={data?.map((item) => ({
            value: item.id,
            label: item.name,
            isBorrow: item.isPossibleBorrow,
            //  (
            //   <div className="flex justify-between items-center py-1">
            //     <span className="text-wrap">{item.name}</span>
            //     <span>+998 93 998 70-55</span>
            //   </div>
            // ),
          }))}
          style={{
            width: "100%",
          }}
          className="w-full h-[35px]"
        />
      </Form.Item>
      <div>
        <Button
          type="primary"
          className="!h-[33px] !w-[33px]"
          icon={<FaUserPlus />}
          onClick={() => setAddClientModal(!clientAddModal)}
        />
      </div>
      <ClientAddModal
        refetch={refetch}
        open={clientAddModal}
        setOpen={setAddClientModal}
      />
    </div>
  );
};

export default SearchClientSelect;
