import DownloadButton from "@/components/actions/DownloadButton";
import MainCard from "@/components/cards/MainCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import useAxios from "@/hooks/useAxios";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Button, ConfigProvider } from "antd";
import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { MdDownload } from "react-icons/md";
import { useSearchParams } from "react-router-dom";
import DerectorTable from "./components/DerectorTable";
import Segmented, { SegmentedLabeledOption } from "antd/es/segmented";
import ManagerTable from "./components/ManagerTable";
import { StoreProfitReportData } from "@/interface/interface";
const EmployeeBonusFromSale = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const [segmentValue, setSegmentValue] = useState("director");
  const dispatch = useAppDispatch();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["salebonusforemployeereport", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<StoreProfitReportData>(
        `salebonusforemployeereport/getall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
          },
        }
      );
      return data && data;
    },
    enabled: true,
  });
  const items: SegmentedLabeledOption[] = [
    {
      value: "director",
      label: "Direktor",
    },
    {
      value: "manager",
      label: "Manajer",
    },
  ];
  useEffect(() => {
    dispatch(setTopTitle(t("Mijozning sotuvdan foydasi")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <div>
        <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
          <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-between items-center">
            <div className="flex gap-3">
              <div className="w-[270px]">
                <StartEndDateFilter />
              </div>
            </div>
            <div>
              <Segmented
                options={items}
                value={segmentValue}
                onChange={(value) => {
                  setSegmentValue(value.toString());
                }}
              />
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
            <DownloadButton
              permission="SETTLEMENT_REPORT_CASHBOX_DOWNLOAD"
              path={"salebonusforemployeereport/downloadexcel"}
              fileName="Sotuvdan bonus"
              icon={<MdDownload fontSize={22} />}
              customParams={{
                paymentSystemTypeId: 2,
              }}
            />
            <div>
              <Button
                className="!rounded-full"
                variant="link"
                type="text"
                onClick={() => refetch()}
                icon={<BiRefresh fontSize={22} />}
              />
            </div>
          </MainCard>
        </div>
      </div>
      <MainCard className="rounded-lg relative">
        <ConfigProvider
          theme={{
            components: {
              Table: {
                headerBg: "#0373b3",
                cellPaddingBlock: 5,
                headerColor: "#fff",
                borderColor: "#979fab",
              },
            },
          }}
        >
          {segmentValue === "director" ? (
            <DerectorTable
              isFetching={isFetching}
              isLoading={isLoading}
              data={data?.directors ?? []}
            />
          ) : (
            <ManagerTable
              isFetching={isFetching}
              isLoading={isLoading}
              data={data?.managers ?? []}
            />
          )}
        </ConfigProvider>
      </MainCard>
    </Fragment>
  );
};

export default EmployeeBonusFromSale;
