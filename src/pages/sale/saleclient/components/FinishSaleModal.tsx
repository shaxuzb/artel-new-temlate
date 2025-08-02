import InputText from "@/components/fields/InputText";
import SelectCustom from "@/components/fields/SelectCustom";
import { Button, Col, Form, Modal, Row } from "antd";
import { FieldProps, FormikProps } from "formik";
import { FC } from "react";
interface ModalPros {
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  formik: FormikProps<FieldProps> | any;
  fieldName: string;
}

const FinishSaleModal: FC<ModalPros> = (props) => {
  const { open, setOpen, formik, fieldName } = props;

  const handleClose = () => {
    setOpen?.(false);
  };

  return (
    <Modal
      title={"Yakunlash"}
      footer={false}
      open={open}
      width={400}
      onCancel={handleClose}
    >
      <Form onFinish={formik.handleSubmit} layout="vertical" className="!mt-3">
        <Row gutter={10}>
          <Col span={24}>
            <SelectCustom
              path="/manual/employeeselectlist"
              label="Manajer"
              isOrganizationId={true}
              formik={formik}
              fieldName={fieldName}
            />
          </Col>
          <Col span={24}>
            <InputText
              label="Ma'lumot"
              fieldName="description"
              formik={formik}
            />
          </Col>
          <Col span={24}>
            <Button
              loading={formik.isSubmitting}
              htmlType="submit"
              className="w-full !py-4"
              type="primary"
            >
              Yakunlash
            </Button>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default FinishSaleModal;
