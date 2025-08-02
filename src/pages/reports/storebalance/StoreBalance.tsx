import DownloadButton from "@/components/actions/DownloadButton";
import MainCard from "@/components/cards/MainCard";
import DateFilter from "@/components/filters/filterfields/DateFilter";
import SupplierFilter from "@/components/filters/filterfields/SupplierFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Divider, Spin } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { MdDownload } from "react-icons/md";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "use-debounce";
const StoreBalance = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const [debouncedParams] = useDebounce(searchParams.toString(), 500);
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["storeBalanse", debouncedParams],
    queryFn: async () => {
      const { data } = await axios.get<any>(`storebalance/get`, {
        params: {
          ...Object.fromEntries(new URLSearchParams(searchParams)),
        },
      });
      return data && data;
    },
    enabled: true,
  });
  useEffect(() => {
    dispatch(setTopTitle(t("Magazin foydasi")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <div>
        <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
          <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-between items-center overflow-scroll scrollbar-hide">
            <div className="flex gap-3">
              <div className="w-[300px]">
                <DateFilter />
              </div>
              <div className="w-[200px]">
                <SupplierFilter />
              </div>
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
            <DownloadButton
              permission="SETTLEMENT_REPORT_COUNTER_PARTY_DOWNLOAD"
              path={"counterpartysettlementreport/downloadexcel"}
              fileName="Yetkazib beruvchi hisobot"
              icon={<MdDownload fontSize={22} />}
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
      <Spin spinning={isLoading || isFetching} className="">
        <div className="grid grid-cols-3 gap-5 max-[1300px]:grid-cols-2 max-[700px]:grid-cols-1">
          {data?.results.map((item: any) => (
            <MainCard className="rounded-none rounded-tl-lg rounded-tr-lg relative p-3 w-full">
              <div className="flex gap-3">
                <div className="flex gap-1 justify-between items-center w-full">
                  <span className="text-lg font-bold text-color-base">
                    Tashkilot:
                  </span>
                  <span className={`font-bold text-base text-color-base`}>
                    {item.organization}
                  </span>
                </div>
              </div>
              <Divider className="!my-2" />
              <div className="flex gap-3">
                <div className="flex gap-1 justify-between items-center w-full">
                  <span className="text-lg text-color-base">
                    {t("Yetkazib beruvchi qarzdorligi:")}
                  </span>
                  <span
                    className={`font-semibold text-base text-color-base ${
                      (item?.debtFromCounterParty ?? 0) < 0 && "!text-[#e70202]"
                    }`}
                  >
                    {numberSpacing(Math.abs(item?.debtFromCounterParty ?? 0))} $
                  </span>
                </div>
              </div>
              <Divider className="!my-2" />
              <div className="">
                <div className="flex gap-3">
                  <div className="flex gap-1 justify-between items-center w-full">
                    <span className="text-lg text-color-base">
                      {t("Bank balansi:")}
                    </span>
                    <span
                      className={`font-semibold text-base text-color-base ${
                        (item?.bankBalance ?? 0) < 0 && "text-red"
                      }`}
                    >
                      {numberSpacing(Math.abs(item?.bankBalance ?? 0))} $
                    </span>
                  </div>
                </div>
                <Divider className="!my-2" />
                <div className="flex gap-3">
                  <div className="flex gap-1 justify-between items-center w-full">
                    <span className="text-lg text-color-base">
                      {t("Kassa balans:")}
                    </span>
                    <span
                      className={`font-semibold text-base text-color-base ${
                        (item?.cashboxBalance ?? 0) < 0 && "text-red"
                      }`}
                    >
                      {numberSpacing(Math.abs(item?.cashboxBalance ?? 0))} $
                    </span>
                  </div>
                </div>
                <Divider className="!my-2" />
                <div className="flex gap-3">
                  <div className="flex gap-1 justify-between items-center w-full">
                    <span className="text-lg text-color-base">
                      Mijoz qarzdorligi:
                    </span>
                    <span
                      className={`font-semibold text-base text-color-base ${
                        (item?.clientDebt ?? 0) < 0 && "!text-[#e70202]"
                      }`}
                    >
                      {numberSpacing(Math.abs(item?.clientDebt ?? 0))} $
                    </span>
                  </div>
                </div>
                <Divider className="!my-2" />
                <div className="flex gap-3">
                  <div className="flex gap-1 justify-between items-center w-full">
                    <span className="text-lg text-color-base">
                      {t("Yuborilgan inkasatsiya:")}
                    </span>
                    <span
                      className={`font-semibold text-base text-color-base ${
                        (item?.encashmentSentSum ?? 0) < 0 && "!text-[#e70202]"
                      }`}
                    >
                      {numberSpacing(Math.abs(item?.encashmentSentSum ?? 0))} $
                    </span>
                  </div>
                </div>
                <Divider className="!my-2" />
                <div className="flex gap-3">
                  <div className="flex gap-1 justify-between items-center w-full">
                    <span className="text-lg text-color-base w-3/4">
                      <LineClampCell
                        text={t("Omborxonadagi mahsulotlar summasi:")}
                      />
                    </span>
                    <span
                      className={`font-semibold text-base text-nowrap text-color-base ${
                        (item?.stockProductSum ?? 0) < 0 && "!text-[#e70202]"
                      }`}
                    >
                      {numberSpacing(Math.abs(item?.stockProductSum ?? 0))} $
                    </span>
                  </div>
                </div>
                <Divider className="!my-2" />
                <div className="flex gap-3">
                  <div className="flex gap-1 justify-between items-center w-full">
                    <span className="text-lg text-color-base">
                      {t("Terminal balansi:")}
                    </span>
                    <span
                      className={`font-semibold text-base text-color-base ${
                        (item?.terminalBalance ?? 0) < 0 && "!text-[#e70202]"
                      }`}
                    >
                      {numberSpacing(Math.abs(item?.terminalBalance ?? 0))} $
                    </span>
                  </div>
                </div>
                <Divider className="!my-2" />
                <div className="flex gap-3">
                  <div className="flex gap-1 justify-between items-center w-full">
                    <span className="text-lg font-bold text-color-base">
                      {t("Jami balans:")}
                    </span>
                    <span
                      className={`font-bold text-base text-color-base ${
                        (item?.totalBalance ?? 0) < 0 && "!text-[#e70202]"
                      }`}
                    >
                      {numberSpacing(Math.abs(item?.totalBalance ?? 0))} $
                    </span>
                  </div>
                </div>
              </div>
            </MainCard>
          ))}
        </div>
      </Spin>
    </Fragment>
  );
};

export default StoreBalance;
