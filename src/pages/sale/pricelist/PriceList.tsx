import MainCard from "@/components/cards/MainCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import useAxios from "@/hooks/useAxios";
import useLocalStorage from "@/hooks/useLocalStorage";
import { PriceListData, PriceListProductsData } from "@/interface/interface";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, ConfigProvider, Table, TableColumnsType } from "antd";
import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { useSearchParams } from "react-router-dom";
import ProductTypeFilter from "@/components/filters/filterfields/ProductTypeFilter";
import PercentFilter from "./components/PercentFilter";
import WarehouseFilter from "@/components/filters/filterfields/WarehouseFilter";
import DownloadButton from "@/components/actions/DownloadButton";
import { FaDownload } from "react-icons/fa";
interface ReassessmentPriceList {
  counterParty: string;
  key: string;
  product: string | undefined;
  counterPartyId: number;
  parentData?: boolean;
  productTypes: PriceListData[];
  children: PriceListData[];
}
interface PaymentTransactionQueryProps {
  results: ReassessmentPriceList[];
}
const PriceList = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const [tableData, setTableData] = useState<PriceListProductsData[]>([]);
  const [changedPriceModal, setChangedPriceModal] = useState<boolean>(false);
  const [selectedList, setSelectedList] = useLocalStorage<
    PriceListProductsData[]
  >("reassissmentPriceList", []);
  const { t } = useTranslation();
  const [filter, _] = useState(false);
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const sharedOnCell = (val: any) => {
    if (val.parentData) {
      return { colSpan: 0 };
    }

    return !val.price ? { className: "!bg-[#ffa5a5]" } : {};
  };
  const tableColumnLabels: TableColumnsType<any> = [
    {
      title: "Nomenklatura",
      align: "start",
      children: [
        {
          dataIndex: "code",
          title: t("Artikul"),
          width: 100,
          onCell: (val) => {
            if (!val.parentData)
              return !val.price ? { className: "!bg-[#ffa5a5]" } : {};
            return {
              colSpan: 3,

              className: "!bg-[#31b0ff0d]",
              // style: {
              //   backgroundColor: "#31b0ff0d",
              // },
            };
          },
          ellipsis: true,
        },
        {
          dataIndex: "name",
          title: t("Mahsulot"),
          width: 300,
          onCell: sharedOnCell,
        },
        {
          dataIndex: "price",
          title: t("Narx"),
          width: 110,
          align: "center",
          render: (value) => {
            return value ? numberSpacing(value) + " UZS" : "";
          },
          onCell: sharedOnCell,
        },
      ],
    },
  ];
  const { data, isLoading, isFetching, refetch, isSuccess } = useQuery({
    queryKey: ["reassissmentPriceList", searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `producttype/getpricelist`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
          },
        }
      );
      return (
        data &&
        data.results.map((item, index) => ({
          ...item,
          key: `${index + 1}`,
          parentData: true,
          code: item.counterParty,
          children: item.productTypes.map((itemChild, indexChild) => ({
            ...itemChild,
            code: itemChild.productType,
            parentData: true,
            children: itemChild.products?.map(
              (itemChildLast, indexChildLast) => ({
                ...itemChildLast,
                key: `${index + 1}${indexChild + 100}${indexChildLast + 1}`,
              })
            ),
            key: `${index + 1}${indexChild + 100}`,
          })),
        }))
      );
    },
    enabled: true,
  });

  useEffect(() => {
    if (isSuccess) {
      setTableData(data);
    }
  }, [isSuccess]);
  return (
    <Fragment>
      <div>
        <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
          <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <div className="w-[200px]">
                <PercentFilter />
              </div>
              <div className="w-[250px]">
                <ProductTypeFilter isWarehouse={false} />
              </div>
              <div className="w-[250px]">
                <WarehouseFilter />
              </div>
            </div>
            {selectedList.length > 0 && (
              <div>
                <Button
                  variant="filled"
                  type="default"
                  onClick={() => setChangedPriceModal(!changedPriceModal)}
                >
                  O'zgarishlarni saqlash
                </Button>
              </div>
            )}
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
            <div>
              <DownloadButton
                fileName="Narxlar ro'yhati"
                permission="PRODUCTTYPE_PRICELIST"
                label="Narxlar ro'yhati"
                organization={false}
                icon={<FaDownload />}
                path="/producttype/downloadpricelistexcel"
              />
            </div>
          </MainCard>
        </div>
        {filter && (
          <MainCard className="flex flex-wrap gap-4 p-3 mb-4">
            <div className="max-w-[270px] w-[270px]">
              <StartEndDateFilter />
            </div>
          </MainCard>
        )}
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
            expandable={{
              defaultExpandedRowKeys: Array.from({ length: 100 }, (_, i) =>
                (i + 1).toString()
              ),
            }}
            rowSelection={{
              columnWidth: 20,
              onSelect: (_, _s, rowSelection) => {
                setSelectedList(
                  rowSelection.filter((item) => !item.parentData)
                );
              },
              checkStrictly: false,
              selectedRowKeys: selectedList.map((item) => item.key),
            }}
            loading={isLoading || isFetching}
            dataSource={tableData}
            scroll={{ y: "calc(100vh - 260px)" }}
            pagination={false}
          />
        </ConfigProvider>
      </MainCard>
    </Fragment>
  );
};

export default PriceList;
