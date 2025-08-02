import MainCard from "@/components/cards/MainCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import SupplierFilter from "@/components/filters/filterfields/SupplierFilter";
import useAxios from "@/hooks/useAxios";
import {
  ProductTurnoverReportChildData,
  ProductTurnoverReportData,
} from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, ConfigProvider, Table, TableColumnsType } from "antd";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { useSearchParams } from "react-router-dom";
const ProductTurnoverReport = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const warehouseId = useAppSelector((state) => state.warehouse);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnsType<ProductTurnoverReportChildData> = [
    {
      dataIndex: "indexId",
      title: t("T/R"),
      width: 50,
      align: "center",
    },
    {
      dataIndex: "product",
      title: t("Nomenklatura"),
      width: 200,
      align: "center",
      render: (value) => {
        return value;
      },
    },
    {
      dataIndex: "counterParty",
      title: t("Yetkazib beruvchi"),
      width: 100,
      align: "center",
      render: (value) => {
        return value;
      },
    },
    {
      dataIndex: "initialQuantity",
      title: t("Boshlang'ich qoldiq"),
      width: 150,
      align: "center",
      render: (value) => {
        return numberSpacing(value);
      },
    },
    {
      dataIndex: "receivedQuantity",
      title: t("Kirim miqdori"),
      width: 150,
      align: "center",
      render: (value) => {
        return numberSpacing(value);
      },
    },
    {
      dataIndex: "soldQuantity",
      title: t("Chiqim miqdori"),
      width: 150,
      align: "center",
      render: (value) => {
        return numberSpacing(value);
      },
    },
    {
      dataIndex: "finalQuantity",
      title: t("Yakuniy qoldiqlar"),
      width: 150,
      align: "center",
      render: (value) => {
        return numberSpacing(value);
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: [
      "productturnoverReport",
      warehouseId,
      searchParams.toString(),
    ],
    queryFn: async () => {
      const { data } = await axios.get<ProductTurnoverReportData>(
        `/productturnoverreport/getall`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
          },
        }
      );
      return (
        data && {
          ...data,
          tables: data.products.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: `${index + 100}${index + 1}`,
          })),
        }
      );
    },
    enabled: true,
  });
  useEffect(() => {
    dispatch(setTopTitle(t("Mahsulot kirim chiqim hisoboti")));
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
                <SupplierFilter clear={true} />
              </div>
            </div>
          </MainCard>
          <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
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
          <Table
            columns={tableColumnLabels}
            bordered
            loading={isLoading || isFetching}
            dataSource={data?.tables || []}
            scroll={{ y: "calc(100vh - 260px)", x: "100%" }}
            pagination={false}
            summary={() => {
              return (
                <Table.Summary fixed>
                  <Table.Summary.Row className="[&>td]:!py-2 [&>td]:font-semibold !rounded-4xl">
                    <Table.Summary.Cell colSpan={3} index={0}>
                      {t("common.table.header.total")}
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={1}>
                      <span>{numberSpacing(data?.initialQuantity ?? 0)}</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={2}>
                      <span>{numberSpacing(data?.receivedQuantity ?? 0)}</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={3}>
                      <span>{numberSpacing(data?.soldQuantity ?? 0)}</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={4}>
                      <span>{numberSpacing(data?.finalQuantity ?? 0)}</span>
                    </Table.Summary.Cell>
                  </Table.Summary.Row>
                </Table.Summary>
              );
            }}
          />
        </ConfigProvider>
      </MainCard>
    </Fragment>
  );
};

export default ProductTurnoverReport;
