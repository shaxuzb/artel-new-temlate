import DownloadButton from "@/components/actions/DownloadButton";
import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import DateFilter from "@/components/filters/filterfields/DateFilter";
import useAxios from "@/hooks/useAxios";
import { WarehouseData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType } from "antd";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { MdDownload } from "react-icons/md";
import { Link, useSearchParams } from "react-router-dom";
interface WarehouseQueryProps {
  results: WarehouseData[];
}
const Product = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<WarehouseData>[] = [
    { dataIndex: "indexId", title: "T/r", align: "center", width: 50 },
    {
      dataIndex: "name",
      title: t("common.table.header.productName"),
      render(value, record) {
        return (
          <Link
            to={`${record.id}${searchParams.get("counterPartyId") ? `?counterPartyId=${searchParams.get(
              "counterPartyId"
            )}`:""}${searchParams.get("choosedDate") ? `&choosedDate=${searchParams.get(
              "choosedDate"
            )}`:""}`}
            className=" line-clamp-1 text-ellipsis overflow-hidden"
          >
            {value}
          </Link>
        );
      },
    },
    {
      dataIndex: "count",
      title: t("common.table.header.fakt"),
      align: "center",
      width: 200,
    },
    {
      dataIndex: "totalPrice",
      title: t("common.table.header.totalPrice"),
      align: "center",
      width: 200,
      render(value) {
        return numberSpacing(value) + " $";
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["warehouse", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<WarehouseQueryProps>(
        `/warehouse/getproducttypeforwarehouse`,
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
          indexId: index + 1,
          key: item.id,
        }))
      );
    },
    enabled: true,
  });
  useEffect(() => {
    dispatch(setTopTitle(t("common.warehouses.warehouse.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <div>
        <MainHeaderCard
          onRefresh={refetch}
          downloadButtons={[
            {
              fileName: "Mahsulotlar",
              label: "Mahsulotlar",
              path: "warehouse/getproducttypereport",
              permission: "WARE_HOUSE_VIEW",
              icon: <MdDownload fontSize={18} />
            },
            {
              fileName: "Mahsulot",
              label: "Mahsulot",
              path: "warehouse/getproductreport",
              permission: "WARE_HOUSE_VIEW",
              icon: <MdDownload fontSize={18} />
            },
            {
              fileName: "Jadval",
              label: "Jadval",
              path: "warehouse/getproducttablereport",
              permission: "WARE_HOUSE_VIEW",
              icon: <MdDownload fontSize={18} />
            }
          ]}
          customButtons={
            <div className="flex gap-2 items-center">
               <DownloadButton
                  permission={"WARE_HOUSE_VIEW"}
                  path={"warehouse/getallproductgroupedsummary"}
                  label={"Umumiy qoldiq"}
                  fileName={"Umumiy qoldiq"}
                  icon={ <MdDownload fontSize={20} />}
                />
                Umumiy qoldiq
            </div>
          }
          filter={{
            isFilter: false,
            customFilter: (
              <div className="flex gap-6">
                <div className="max-w-[200px] w-[200px]">
                  <DateFilter />
                </div>
              </div>
            ),
          }}
        />
      </div>
      <MainCard className="rounded-lg bg-white relative">
        <Table
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data}
          scroll={{ y: "calc(100vh - 240px)", x: "max-content" }}
          pagination={false}
          summary={(pageData) => {
            let totalCount = 0;
            let totalAllPrice = 0;

            pageData.forEach(({ count, totalPrice }) => {
              totalCount += count;
              totalAllPrice += totalPrice;
            });

            return (
              <Table.Summary fixed>
                <Table.Summary.Row className="[&>td]:!py-2 [&>td]:font-semibold !rounded-4xl">
                  <Table.Summary.Cell colSpan={2} index={0}>
                    {t("common.table.header.total")}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={1}>
                    <span>{totalCount}</span>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={2}>
                    <span>{numberSpacing(totalAllPrice)} $</span>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </MainCard>
    </div>
  );
};

export default Product;
