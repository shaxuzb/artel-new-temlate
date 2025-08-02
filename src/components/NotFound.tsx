import React from "react";
import { Button, Result } from "antd";
import MainCard from "./cards/MainCard";

const NotFound: React.FC = () => (
  <MainCard className="h-[calc(100vh_-_90px)] flex justify-center items-center">
    <Result
      status="404"
      title="404"
      subTitle="Kechirasiz, siz tashrif buyurgan sahifa mavjud emas."
      extra={
        <Button type="primary" color="red">
          Orqaga qaytish
        </Button>
      }
    />
  </MainCard>
);

export default NotFound;
