import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { Button, Checkbox, Col, Form, Modal, Row } from "antd";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import * as yup from "yup";
import SyncSelect from "./SyncSelect";
import SelectCustom from "@/components/fields/SelectCustom";
import { useAppSelector } from "@/store/hooks";
interface ModalPros {
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
}
const schemaAuth = yup.object({
  id: yup.number().nullable(),
});
interface SyncInitialValues {
  id: number | null;
  warehouseId: number | null;
  counterPartyId?: number | null;
}
const options = [
  {
    name: "Bank",
    id: 1,
  },
  {
    name: "Kassa",
    id: 2,
  },
  {
    name: "Yetkazib beruvchi",
    id: 3,
  },
  {
    name: "Mijoz",
    id: 4,
  },
];

const SyncModal: FC<ModalPros> = (props) => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { open, setOpen } = props;
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const [selectValue, setSelectValue] = useState<any>(null);
  const [checked, setChecked] = useState<boolean>(false);
  const formik = useFormik<SyncInitialValues>({
    initialValues: {
      id: null,
      warehouseId: warehouseId,
      counterPartyId: null,
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      try {
        const response =
          selectValue === 1
            ? await axiosPrivate.post("balanceinfo/adjustfirmbalance", values)
            : selectValue === 2
            ? await axiosPrivate.post(
                "balanceinfo/adjustcashboxbalance",
                values
              )
            : selectValue === 3
            ? await axiosPrivate.post(
                "balanceinfo/adjustdebtfromcounterparty",
                values
              )
            : checked
            ? await axiosPrivate.post("balanceinfo/adjustallclientbalances", {
                warehouseId: warehouseId,
              })
            : await axiosPrivate.post(
                "balanceinfo/adjustclientbalance",
                values
              );

        if (response) {
          sendNotification({
            msg:
              selectValue === 1
                ? "Bank sinxronlandi"
                : selectValue === 2
                ? "Kassa sinxronlandi"
                : selectValue === 3
                ? "Yetkazib beruvchi sinxronlandi"
                : "Mijoz sinxronlandi",
            variant: "success",
          });
          setSelectValue(null);
          formik.resetForm();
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
  const handleClose = () => {
    formik.resetForm();
    setOpen?.(false);
  };
  useEffect(() => {
    formik.setFieldValue("warehouseId", warehouseId, true);
  }, [warehouseId]);
  return (
    <Modal
      title={"Sinxronlash"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <SyncSelect
              options={options}
              selectValue={selectValue}
              setSelectValue={setSelectValue}
              formik={formik}
            />
          </Col>
          {selectValue === 1 ? (
            <Col span={24}>
              <SelectCustom
                fieldName="id"
                refetchSync="firm"
                formik={formik}
                label="Bankni tanlang"
                path="manual/bankselectlist"
                isOrganizationId={true}
              />
            </Col>
          ) : selectValue === 2 ? (
            <Col span={24}>
              <SelectCustom
                fieldName="id"
                refetchSync="cashbox"
                formik={formik}
                label="Kassani tanlang"
                path="manual/cashboxselectlist"
                isOrganizationId={true}
              />
            </Col>
          ) : selectValue === 3 ? (
            <Col span={24}>
              <SelectCustom
                fieldName="counterPartyId"
                refetchSync="supplier"
                formik={formik}
                label="Yetkazib beruvchini tanlang"
                path="manual/counterpartyselectlist"
                isOrganizationId={true}
              />
            </Col>
          ) : (
            selectValue === 4 && (
              <Col span={24} className="relative">
                <SelectCustom
                  fieldName="id"
                  refetchSync="client"
                  formik={formik}
                  label="Mijozni tanlang"
                  path="manual/clientselectlist"
                  isPossibleBorrow={true}
                  disabled={checked}
                  isOrganizationId={true}
                />
                <div className="absolute top-0 right-3 flex gap-2 items-center">
                  <span className="text-word-secondary">Hamma mijoz</span>
                  <Checkbox
                    checked={checked}
                    onChange={(e) => setChecked(e.target.checked)}
                  />
                </div>
              </Col>
            )
          )}
          <Col span={24}>
            <Button
              loading={formik.isSubmitting}
              htmlType="submit"
              className="w-full !py-4"
              type="primary"
            >
              Saqlash
            </Button>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default SyncModal;
