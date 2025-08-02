import DownloadButton from "@/components/actions/DownloadButton";
import MainCard from "@/components/cards/MainCard";
import ClientFilter from "@/components/filters/filterfields/ClientFilter";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import { ClientReportData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { customDate, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, ConfigProvider, Table, TableColumnsType } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { MdDownload } from "react-icons/md";
import { Link, useSearchParams } from "react-router-dom";
const ClientReport = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const dispatch = useAppDispatch();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const sharedOnCell = (val: ClientReportData) => {
    if (val.parentData) {
      return { colSpan: 0 };
    }

    return {};
  };
  const tableColumnLabels: TableColumnsType<ClientReportData> = [
    {
      title: "Mijoz",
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
                align: "center",
              };
            return {
              colSpan: 4,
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
          width: 200,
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
          width: 350,
          align: "center",
          render: (value, record) => {
            return record.recordTypeValue === 5 ? (
              <Link to={`/main/sale/expense-product/view/${record.id}`}>
                <LineClampCell text={value} />
              </Link>
            ) : (
              <LineClampCell text={value} />
            );
          },
          onCell: sharedOnCell,
        },
        {
          dataIndex: "paymentSystemType",
          title: t("To'lov turi"),
          width: 100,
          className: "text-nowrap",
          align: "center",
          onCell: sharedOnCell,
        },
      ],
    },
    {
      dataIndex: "initialBalance",
      title: t("Mijoz balansi"),
      width: 200,
      className: "text-nowrap",
      align: "center",
      render: (value) => {
        return value ? numberSpacing(value) + " UZS" : "0";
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
      dataIndex: "orderSum",
      title: t("Mahsulot summasi"),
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
      dataIndex: "incomeSumUzs",
      title: t("Kirim so'mda"),
      width: 200,
      className: "text-nowrap",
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
      dataIndex: "expenseSumUzs",
      title: t("Qaytarish so'mda"),
      width: 200,
      className: "text-nowrap",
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
      dataIndex: "finalBalance",
      title: t("Tugash qoldiq"),
      width: 200,
      className: "text-nowrap",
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
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["clientReport", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<ClientReportData>(
        `/clientsettlement/getall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
          },
        }
      );
      return (
        data && [
          {
            ...data,
            indexId: data.name,
            parentData: true,
            key: `1`,
            children: data.tables.map((itemChild, indexChild) => ({
              ...itemChild,
              indexId: itemChild.ordinalNumber,
              key: `1${indexChild + 1}`,
            })),
          },
        ]
      );
    },
    enabled: true,
  });
  useEffect(() => {
    dispatch(setTopTitle(t("common.report.client.title")));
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
              <div className="w-[300px]">
                <ClientFilter
                  getFirst={true}
                  clear={false}
                  getDebtClients={true}
                />
              </div>
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
            <DownloadButton
              permission="SETTLEMENT_REPORT_CLIENT_DOWNLOAD"
              path={"clientsettlement/download"}
              label="Mijoz yuklash"
              fileName="Mijoz hisobot"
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
              defaultExpandedRowKeys: Array.from(
                { length: 100 },
                (_, i) => `${i + 1}`
              ),
            }}
            loading={isLoading || isFetching}
            dataSource={
              Array.isArray(data) &&
              data.length > 0 &&
              data[0].tables.length > 0
                ? data
                : []
            }
            scroll={{ y: "calc(100vh - 260px)", x: "100%" }}
            pagination={false}
          />
        </ConfigProvider>
      </MainCard>
    </Fragment>
  );
};

export default ClientReport;
