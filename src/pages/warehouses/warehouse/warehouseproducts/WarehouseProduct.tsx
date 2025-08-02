import MainCard from "@/components/cards/MainCard";
import useAxios from "@/hooks/useAxios";
import { WarehouseProductData } from "@/interface/interface";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Table, TableColumnType } from "antd";
import { useEffect, useState } from "react";
import { MdOutlineMenu } from "react-icons/md";
import { useParams, useSearchParams } from "react-router-dom";
import WarehouseProductSerialView from "../components/WarehouseProductSerialView";
import { BiRefresh, BiSave } from "react-icons/bi";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import DateFilter from "@/components/filters/filterfields/DateFilter";
interface WarehouseProductQueryProps {
  results: WarehouseProductData[];
}
const WarehouseProduct = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const axios = useAxios();
  const params = useParams();
  const [itemData, setItemData] = useState<WarehouseProductData | null>(null);
  const { id } = params;
  const [searchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<WarehouseProductData>[] = [
    {
      dataIndex: "indexId",
      title: "CH",
      align: "center",
      width: 70,
      render(_, record) {
        return (
          <Button
            icon={<MdOutlineMenu />}
            type="primary"
            style={{
              borderRadius: "50%",
              backgroundColor: "ActiveBorder",
              boxShadow: "none",
            }}
            onClick={() => {
              setItemData(record);
            }}
          />
        );
      },
    },
    {
      dataIndex: "name",
      title: t("common.table.header.productName"),
    },
    {
      dataIndex: "totalPrice",
      title: t("common.table.header.price"),
      align: "center",
      width: 200,
      render(value) {
        return numberSpacing(value) + " $";
      },
    },
    {
      dataIndex: "sapCode",
      title: t("common.table.header.sapCode"),
      width: 200,
      align: "center",
    },
    {
      dataIndex: "limit",
      title: t("common.table.header.limit"),
      align: "center",
      render(value) {
        return value ? value : "-";
      },
      width: 100,
    },
    {
      dataIndex: "remainder",
      title: t("common.table.header.remainder"),
      align: "center",
      render(value) {
        return value ? value : "-";
      },
      width: 100,
    },
    {
      dataIndex: "quantityReserved",
      title: t("common.table.header.difference"),
      align: "center",
      render(value) {
        return value ? value : "-";
      },
      width: 100,
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["warehouseProductGetId", warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<WarehouseProductQueryProps>(
        `/warehouse/getproductforwarehouse?productTypeId=${id}`,
        {
          params: {
            warehouseId: warehouseId,
            ...Object.fromEntries(new URLSearchParams(searchParams)),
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
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("Omborxonadagi mahsulotlar")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
        <div className="bg-card-base shadow-md rounded-lg p-2 w-full flex justify-between items-center">
              <div className="flex gap-6">
               
                <div className="max-w-[200px] w-[200px]">
                  <DateFilter />
                </div>
              </div>
        </div>
        <div className="bg-card-base shadow-md rounded-lg p-2 flex gap-2">
          <div>
            <Button
              variant="link"
              type="text"
              onClick={() => refetch()}
              icon={<BiRefresh fontSize={22} />}
            />
          </div>
          <div>
            <Button
              variant="link"
              type="text"
              icon={<BiSave fontSize={22} />}
            />
          </div>
        </div>
      </div>
      <MainCard className="rounded-lg relative">
        <Table
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data}
          scroll={{ y: "calc(100vh - 250px)", x: "max-content" }}
          pagination={false}
          summary={(pageData) => {
            let totalPriceAll = 0;

            pageData.forEach(({ totalPrice }) => {
              totalPriceAll += totalPrice;
            });

            return (
              pageData.length > 0 && (
                <Table.Summary fixed>
                  <Table.Summary.Row className="[&>td]:!py-2 [&>td]:font-semibold">
                    <Table.Summary.Cell colSpan={2} index={0}>
                      {t("common.table.header.total")}
                    </Table.Summary.Cell>
                    <Table.Summary.Cell className="text-center" index={1}>
                      <span>{numberSpacing(totalPriceAll)} $</span>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell
                      colSpan={4}
                      index={0}
                    ></Table.Summary.Cell>
                  </Table.Summary.Row>
                </Table.Summary>
              )
            );
          }}
        />
      </MainCard>
      {itemData && (
        <WarehouseProductSerialView
          open={!!itemData}
          onClose={() => setItemData(null)}
          item={itemData && itemData}
        />
      )}
    </div>
  );
};

export default WarehouseProduct;
