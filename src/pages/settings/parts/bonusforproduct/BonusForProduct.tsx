import MainCard from "@/components/cards/MainCard";
import useAxios from "@/hooks/useAxios";
import useLocalStorage from "@/hooks/useLocalStorage";
import { PriceListProductsData } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Button, ConfigProvider, Switch, Table, TableColumnsType } from "antd";
import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { useSearchParams } from "react-router-dom";
import BonusAddModal from "./BonusAddModal";
interface BonusForProductData {
  counterPartyName: string;
  key: string;
  product: string | undefined;
  counterPartyId: number;
  parentData?: boolean;
  productTypes: BonusForProductTypeData[];
  children: BonusForProductTypeData[];
}
interface BonusForProductTypeData {
  key: string;
  productTypeId: number;
  productTypeName: string;
  product: string | undefined;
  productSettings: BonusForProductTypeChildData[];
}
export interface BonusForProductTypeChildData {
  id: number;
  key: string;
  productId: number;
  product: string;
  byBonus: boolean;
  bySale: boolean;
}
interface PaymentTransactionQueryProps {
  results: BonusForProductData[];
}
export const BonusForProduct = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const [tableData, setTableData] = useState<PriceListProductsData[]>([]);
  const [changedPriceModal, setChangedPriceModal] = useState<boolean>(false);
  const warehouseId = useAppSelector((state) => state.warehouse);
  const [selectedList, setSelectedList] = useLocalStorage<
    BonusForProductTypeChildData[]
  >("bonusProducts", []);
  const { t } = useTranslation();
  const axios = useAxios();
  const [searchParams] = useSearchParams();
  const sharedOnCell = (val: any) => {
    if (val.parentData) {
      return { colSpan: 0 };
    }

    return {};
  };
  const tableColumnLabels: TableColumnsType<any> = [
    {
      title: "Nomenklatura",
      align: "start",
      children: [
        {
          dataIndex: "product",
          title: t("Mahsulot"),
          width: 300,
          onCell: (val) => {
            if (!val.parentData) return {};
            return {
              colSpan: 3,
              // style: {
              //   backgroundColor: "#31b0ff0d",
              // },
            };
          },
          ellipsis: true,
        },
        {
          dataIndex: "byBonus",
          title: t("Bonusdan foyda"),
          width: 70,
          align: "center",
          render: (value, record) => {
            return (
              <Switch
                autoFocus
                checked={value}
                onChange={() => {
                  handleSave({ ...record, byBonus: !value, bySale: !!value });
                }}
              />
            );
          },
          onCell: sharedOnCell,
        },
        {
          dataIndex: "bySale",
          title: t("Sotuvdan foyda"),
          width: 70,
          align: "center",
          render: (value, record) => {
            return (
              <Switch
                checked={value}
                onChange={() => {
                  handleSave({ ...record, bySale: !value, byBonus: !!value });
                }}
              />
            );
          },
          onCell: sharedOnCell,
        },
      ],
    },
  ];
  const handleSave = (row: PriceListProductsData) => {
    if (selectedList.some((item) => item.id === row.id)) {
      const newData = [...tableData];
      for (let i = 0; i < newData.length; i++) {
        const counterParty = newData[i] as any;
        for (let j = 0; j < counterParty.children.length; j++) {
          const product = counterParty.children[j];
          for (let k = 0; k < product.children.length; k++) {
            const item = product.children[k];

            if (item.key === row.key) {
              product.children[k] = {
                ...item,
                ...row,
              };
              break;
            }
          }
        }
      }
      const newSelectedData = [...selectedList];

      for (let i = 0; i < newSelectedData.length; i++) {
        const item = newSelectedData[i];

        if (item.key === row.key) {
          newSelectedData[i] = {
            ...item,
            ...row,
          };
          break;
        }
      }
      setSelectedList(newSelectedData);
      setTableData(newData);
    }
  };
  const { data, isLoading, isFetching, refetch, isSuccess } = useQuery({
    queryKey: ["bonusForProducts", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `/bonussetting/getall`,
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
          key: `${index + 1}`,
          parentData: true,
          product: item.counterPartyName,
          children: item.productTypes.map((itemChild, indexChild) => ({
            ...itemChild,
            product: itemChild.productTypeName,
            parentData: true,
            children: itemChild.productSettings?.map(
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
            {/* <div className="w-[300px]">
              <ProductTypeFilter />
            </div> */}
            {selectedList.length > 0 && (
              <div>
                <Button
                  variant="filled"
                  type="default"
                  onClick={() => setChangedPriceModal(!changedPriceModal)}
                >
                  Bonus belgilash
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
      {changedPriceModal && (
        <BonusAddModal
          selecttedProducts={selectedList}
          setSelectList={setSelectedList}
          open={changedPriceModal}
          setOpen={setChangedPriceModal}
          refetch={refetch}
        />
      )}
    </Fragment>
  );
};
