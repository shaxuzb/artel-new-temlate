import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { MonthlyBonusData, SelectData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQueries } from "@tanstack/react-query";
import { Button, Checkbox, Form, Modal, Table, TableColumnProps } from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import * as yup from "yup";
interface ModalPros {
  open?: boolean;
  refetch: () => void;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  editData?: MonthlyBonusData | null;
  setEditData?: React.Dispatch<React.SetStateAction<MonthlyBonusData | null>>;
}
const schemaAuth = yup.object({
  id: yup.number().required("Login majburiy"),
  tables: yup.array().required("Login majburiy"),
});
interface InitialValues {
  id: number;
  tables: {
    organizationCategoryId: number | null;
    organizationCategory: string;
    standardBonus: boolean;
    extraBonus: boolean;
  }[];
}
const ModalCategoryBonus: FC<ModalPros> = (props) => {
  const { open, setOpen, refetch, editData, setEditData } = props;
  const axiosPrivate = useAxios();
  const [hasCategories, setHasCategories] = useState<boolean>(false);
  const sendNotification = useNotification();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const formik = useFormik<InitialValues>({
    initialValues: {
      id: editData?.id || 0,
      tables: [],
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response = await axiosPrivate.post(
          "productbonusbycategory/updatechilddto",
          values
        );

        if (response) {
          sendNotification({
            msg: "Kategoriyaga bonus qo'shildi",
            variant: "success",
          });
          setOpen?.(false);
          formik.resetForm();
          setEditData?.(null);
          refetch();
        }
      } catch (err: unknown) {
        if (err instanceof AxiosError) {
          sendNotification({
            msg: err.response?.data?.detail || err.message,
            variant: "error",
          });
        } else if (err instanceof Error) {
          sendNotification({
            msg: err.message,
            variant: "error",
          });
        } else {
          sendNotification({
            msg: "Unknown error occurred",
            variant: "error",
          });
        }
      }
    },
  });
  const tableColumns: TableColumnProps<InitialValues["tables"][number]>[] = [
    {
      dataIndex: "organizationCategory",
      title: "Kategoriyalar",
    },
    {
      dataIndex: "standardBonus",
      title: "Standart bonus",
      align: "center",
      render: (val, record) => {
        return (
          <Checkbox
            checked={val}
            onChange={(e) => {
              formik.setFieldValue(
                "tables",
                formik.values.tables.map((item) => {
                  if (
                    item.organizationCategoryId ===
                    record.organizationCategoryId
                  ) {
                    return { ...item, standardBonus: e.target.checked };
                  }
                  return item;
                }),
                true
              );
            }}
          />
        );
      },
    },
    {
      dataIndex: "extraBonus",
      align: "center",
      render: (val, record) => {
        return (
          <Checkbox
            checked={val}
            onChange={(e) => {
              formik.setFieldValue(
                "tables",
                formik.values.tables.map((item) => {
                  if (
                    item.organizationCategoryId ===
                    record.organizationCategoryId
                  ) {
                    return { ...item, extraBonus: e.target.checked };
                  }
                  return item;
                }),
                true
              );
            }}
          />
        );
      },
      title: "Extra bonus",
    },
  ];
  const handleClose = () => {
    formik.resetForm();
    setEditData?.(null);
    setOpen?.(false);
  };
  const [categories, getBonusCategory] = useQueries({
    queries: [
      {
        queryKey: ["categoriesChildDto", editData?.id],
        queryFn: async () => {
          const { data } = await axiosPrivate.get<SelectData[]>(
            `manual/organizationcategoryselectlist`
          );
          return data && data;
        },
        enabled: true,
      },
      {
        queryKey: ["productbonusbycategorygetchilddto"],
        queryFn: async () => {
          const { data } = await axiosPrivate.get<InitialValues>(
            `productbonusbycategory/getchilddto/${editData?.id}`
          );
          return data && data;
        },
        enabled: hasCategories,
      },
    ],
  });
  useEffect(() => {
    if (categories.isSuccess && categories.data) {
      setHasCategories(true);
    }
  }, [categories.isSuccess, categories.data]);
  useEffect(() => {
    if (getBonusCategory.isSuccess) {
      if (getBonusCategory.data) {
        const changed = categories.data?.map((item) => {
          const matchedRow = getBonusCategory.data.tables.find(
            (d) => d.organizationCategoryId === item.id
          );

          return matchedRow
            ? {
                organizationCategoryId: item.id,
                organizationCategory: item.name,
                standardBonus: matchedRow.standardBonus,
                extraBonus: matchedRow.extraBonus,
              }
            : {
                organizationCategoryId: item.id,
                organizationCategory: item.name,
                standardBonus: false,
                extraBonus: false,
              };
        });

        formik.setFieldValue("tables", changed, true);
        formik.setFieldValue("id", editData?.id || 0, true);
      }
    }
  }, [getBonusCategory.data, getBonusCategory.isSuccess]);
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [warehouseId]);
  return (
    <Modal
      title={"Kategoriyaga bonus qo'shish"}
      footer={false}
      open={open}
      width={800}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Table
          columns={tableColumns}
          loading={categories.isLoading || getBonusCategory.isLoading}
          dataSource={formik.values.tables}
          rowKey="organizationCategoryId"
          pagination={false}
        />
        <div className="flex justify-end">
          <Button
            type="primary"
            htmlType="submit"
            className="!mt-3"
            loading={formik.isSubmitting}
          >
            Saqlash
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default ModalCategoryBonus;
