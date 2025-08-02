import DownloadButton from "@/components/actions/DownloadButton";
import MainCard from "@/components/cards/MainCard";
import BankFilter from "@/components/filters/filterfields/BankFilter";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import useAxios from "@/hooks/useAxios";
import { CashFirmReportData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, ConfigProvider, Table, TableColumnsType } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { MdDownload } from "react-icons/md";
import { useSearchParams } from "react-router-dom";
interface PaymentTransactionQueryProps {
  results: CashFirmReportData[];
}
const BankReport = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const dispatch = useAppDispatch();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const sharedOnCell = (val: CashFirmReportData) => {
    if (val.parentData) {
      return { colSpan: 0 };
    }

    return {};
  };
  const tableColumnLabels: TableColumnsType<CashFirmReportData> = [
    {
      title: "Bank",
      align: "start",
      children: [
        {
          dataIndex: "indexId",
          title: t("T/r"),

          width: 50,
          onCell: (val) => {
            if (!val.parentData)
              return {
                className: "[&_span]:!hidden [&_button]:!hidden text-center",
              };
            return {
              colSpan: 3,
              align: "left",
              style: {
                backgroundColor: "#31b0ff0d",
              },
            };
          },
          ellipsis: true,
        },
        {
          dataIndex: "dateTime",
          title: t("Sana"),
          width: 160,
          className: "text-nowrap",
          align: "center",
          render: (value) => {
            return customDate(value);
          },
          onCell: sharedOnCell,
        },
        {
          dataIndex: "name",
          title: t("Hujjat raqami"),
          width: 360,
          align: "center",
          onCell: sharedOnCell,
        },
      ],
    },
    {
      dataIndex: "initialBalanceUzs",
      title: t("Boshlang'ich balans so'mda"),
      width: 180,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " UZS" : "";
      },
      onCell: (val) => {
        if (val.parentData) {
          return {
            style: {
              backgroundColor: "#31b0ff0d",
            },
          };
        } else {
          return {};
        }
      },
    },
    {
      dataIndex: "incomeUzs",
      title: t("Kirim so'mda"),
      width: 150,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " UZS" : "";
      },
      onCell: (val) => {
        if (val.parentData) {
          return {
            style: {
              backgroundColor: "#31b0ff0d",
            },
          };
        } else {
          return {};
        }
      },
    },
    {
      dataIndex: "expenseUzs",
      title: t("Chiqim so'mda"),
      width: 150,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " UZS" : "";
      },
      onCell: (val) => {
        if (val.parentData) {
          return {
            style: {
              backgroundColor: "#31b0ff0d",
            },
          };
        } else {
          return {};
        }
      },
    },
    {
      dataIndex: "finalBalanceUzs",
      title: t("Yakuniy balans so'mda"),
      width: 150,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " UZS" : ""}
          </span>
        );
      },
      onCell: (val) => {
        if (val.parentData) {
          return {
            style: {
              backgroundColor: "#31b0ff0d",
            },
          };
        } else {
          return {};
        }
      },
    },
    // {
    //   dataIndex: "organization",
    //   title: t("Tashkilot"),
    //   width: 150,
    //   align: "center",
    //   render: () => {
    //     return "Showroom";
    //   },
    //   onCell: (val) => {
    //     if (val.parentData) {
    //       return {
    //         style: {
    //           backgroundColor: "#31b0ff0d",
    //         },
    //       };
    //     } else {
    //       return {};
    //     }
    //   },
    // },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["banksettlementreport", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `/cashfirmsettlementreport/getallfirm`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
          },
        }
      );
      return (
        data &&
        data.results.map((item, index) => ({
          ...item,
          indexId: item.name,
          parentData: true,
          key: `${index + 1}`,
          children: item.tableList.map((itemChild, indexChild) => ({
            ...itemChild,
            indexId: itemChild.orderNumber,
            key: `${index + 100}${indexChild + 1}`,
          })),
        }))
      );
    },
    enabled: true,
  });
  useEffect(() => {
    dispatch(setTopTitle(t("common.report.bank.title")));
  }, [dispatch, t]);
  return (
    <Fragment>
      <div>
        <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
          <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-between items-center">
            <div className="flex gap-3">
              <div className="w-[300px]">
                <StartEndDateFilter />
              </div>
               <div className="w-[200px]">
                <BankFilter />
              </div>
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
            <DownloadButton
              permission="SETTLEMENT_REPORT_BANK_DOWNLOAD"
              path={"cashfirmsettlementreport/downloadexcel"}
              fileName="Bank hisobot"
              icon={<MdDownload fontSize={22} />}
              customParams={{
                paymentSystemTypeId: 1,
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
                borderColor: "#979fab"
              },
            },
          }}
        >
          <Table
            columns={tableColumnLabels}
            bordered
            expandable={{
              defaultExpandedRowKeys: ["1", "2", "3", "4", "5", "6", "7", "8"],
            }}
            loading={isLoading || isFetching}
            dataSource={data ? data : []}
            scroll={{ y: "calc(100vh - 260px)", x: "100%" }}
            pagination={false}
          />
        </ConfigProvider>
      </MainCard>
    </Fragment>
  );
};

export default BankReport;
