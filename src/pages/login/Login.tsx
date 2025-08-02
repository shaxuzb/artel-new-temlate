import authImage from "@/assets/images/auth/authimage.jpg";
import InputPasword from "@/components/fields/InputPasword";
import InputText from "@/components/fields/InputText";
import useNotification from "@/hooks/useNotification";
import { AuthToken } from "@/interface/interface";
import { login } from "@/store/features/authSlice";
import { useAppDispatch } from "@/store/hooks";
import { Button, Card, Form } from "antd";
import axios from "axios";
import { useFormik } from "formik";
import { useState } from "react";
import * as yup from "yup";

const schemaAuth = yup.object({
  username: yup.string().required("Login majburiy"),
  password: yup.string().required("Kodni kiriting"),
});
const Login = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const sendNOtification = useNotification();
  const formik = useFormik<yup.InferType<typeof schemaAuth>>({
    initialValues: {
      password: "",
      username: "",
    },
    validationSchema: schemaAuth,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response = await axios.post<AuthToken>(
          `${import.meta.env.VITE_API_BASE_URL}/account/login`,
          values
        );
        if (response.data) {
          dispatch(login(response.data));
          setLoading(false);
          sendNOtification({
            msg: "Tizimga kirdingiz",
            variant: "success",
          });
          formik.resetForm();
        }
      } catch (err) {
        setLoading(false);
        sendNOtification({
          msg: "Hatolik",
          variant: "error",
        });
      }
    },
  });
  return (
    <div
      style={{
        backgroundImage: `url(${authImage})`,
        backgroundPosition: "center",
        backgroundSize: "contain",
      }}
      className="w-full h-screen relative z-[1] login-bg-image flex items-center max-md:justify-center"
    >
      <div className="ml-auto mr-42 max-md:mx-2">
        <Card className=" !p-6 w-[400px]">
          <div>
            <h1 className="text-3xl">Kirish</h1>
          </div>
          <Form
            style={{ maxWidth: 600 }}
            onFinish={formik.handleSubmit}
            layout="vertical"
          >
            <InputText formik={formik} fieldName="username" label="Login" />
            <InputPasword
              formik={formik}
              fieldName="password"
              label="Password"
            />
            <div>
              <Form.Item label={null}>
                {/* <div className="flex justify-end">
                <span>Parolni unutdingizmi?</span>
              </div> */}
                <Button
                  loading={loading}
                  className="w-full !mt-3 !h-11 !text-base "
                  htmlType="submit"
                >
                  Kirish
                </Button>
              </Form.Item>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default Login;
