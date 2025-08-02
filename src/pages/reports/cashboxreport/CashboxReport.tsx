import DownloadButton from "@/components/actions/DownloadButton";
import MainCard from "@/components/cards/MainCard";
import PaymentSystemTypeFilter from "@/components/filters/filterfields/PaymentSystemTypeFilter";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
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
const CashboxReport = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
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
      title: "Kassa nomi",
      align: "start",
      children: [
        {
          dataIndex: "indexId",
          title: t("T/r"),
          fixed: "left",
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
                backgroundColor: "#F4FBFF",
              },
            };
          },
          ellipsis: true,
        },
        {
          dataIndex: "dateTime",
          title: t("Sana"),
          fixed: "left",
          width: 150,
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
          fixed: "left",
          width: 200,
          align: "center",
          render: (val) => <LineClampCell text={val} />,
          onCell: sharedOnCell,
        },
      ],
    },
    {
      dataIndex: "initialBalanceUsd",
      title: t("Boshlang'ich balans valyutada"),
      width: 140,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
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
    {
      dataIndex: "initialBalanceUzs",
      title: t("Boshlang'ich balans so'mda"),
      width: 180,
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
    {
      dataIndex: "incomeUsd",
      title: t("Kirim valyutada"),
      width: 130,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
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
    {
      dataIndex: "incomeUzs",
      title: t("Kirim so'mda"),
      width: 200,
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
      dataIndex: "expenseUsd",
      title: t("Chiqim valyutada"),
      width: 150,
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " $" : "";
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
      width: 200,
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
      width: 200,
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
    {
      dataIndex: "finalBalanceUsd",
      title: t("Yakuniy balans valyutada"),
      width: 150,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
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
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["cashfirmReport", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `/cashfirmsettlementreport/getall`,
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
    dispatch(setTopTitle(t("common.report.cashbox.title")));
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
               <div className="w-[200px]">
                <PaymentSystemTypeFilter />
              </div>
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
            <DownloadButton
              permission="SETTLEMENT_REPORT_CASHBOX_DOWNLOAD"
              path={"cashfirmsettlementreport/downloadexcel"}
              fileName="Kassa hisobot"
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

export default CashboxReport;
