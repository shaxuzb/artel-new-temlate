import MainCard from "@/components/cards/MainCard";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch } from "@/store/hooks";
import { Col, Row } from "antd";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const DashboardWarehouse = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.dashboard.dashboardWarehouse.title")));
  }, [dispatch, t]);
  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
          <MainCard className="h-46">s</MainCard>
        </Col>
        <Col span={24} sm={{ span: 12 }} md={{ span: 16 }}>
          <MainCard className="h-46 p-3">
            <div className="h-full">
              <div className="h-1/2">
                <div className="flex flex-col justify-between pb-3 content-between h-full">
                  <h1 className="">Transactions</h1>
                  <p>
                    <b>Total 48.5% Growth</b> 😎this month
                  </p>
                </div>
              </div>
              <div className="grid items-center grid-cols-4 h-1/2">
                {Array.from({ length: 4 }, (_, index) => (
                  <div key={index} className="flex h-12 gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#000]"></div>
                    <div className="flex flex-col justify-between h-full">
                      <span>Sales</span>
                      <h1 className="text-lg leading-[15px] font-weight-bold">245k</h1>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </MainCard>
        </Col>
        <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
          <MainCard className="h-86">s</MainCard>
        </Col>
        <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
          <MainCard className="h-86">s</MainCard>
        </Col>
        <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
          <Row gutter={[16, 16]}>
            <Col span={24} sm={{ span: 12 }} md={{ span: 12 }}>
              <MainCard className="h-41">s</MainCard>
            </Col>
            <Col span={24} sm={{ span: 12 }} md={{ span: 12 }}>
              <MainCard className="h-41">s</MainCard>
            </Col>
            <Col span={24} sm={{ span: 12 }} md={{ span: 12 }}>
              <MainCard className="h-41">s</MainCard>
            </Col>
            <Col span={24} sm={{ span: 12 }} md={{ span: 12 }}>
              <MainCard className="h-41">s</MainCard>
            </Col>
          </Row>
        </Col>
        <Col span={24} sm={{ span: 12 }} md={{ span: 8 }}>
          <MainCard className="h-6">s</MainCard>
        </Col>
        <Col span={24} sm={{ span: 12 }} md={{ span: 16 }}>
          <MainCard className="h-6">s</MainCard>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardWarehouse;
