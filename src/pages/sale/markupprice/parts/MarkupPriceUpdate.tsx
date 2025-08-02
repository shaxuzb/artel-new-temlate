import MainCard from "@/components/cards/MainCard";
import StartEndDateFilter from "@/components/filters/filterfields/StartEndDateFilter";
import useAxios from "@/hooks/useAxios";
import useLocalStorage from "@/hooks/useLocalStorage";
import {
  AuthToken,
  PriceListData,
  PriceListProductsData,
} from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import {
  Button,
  ConfigProvider,
  Input,
  InputRef,
  Table,
  TableColumnsType,
} from "antd";
import { Fragment, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BiRefresh } from "react-icons/bi";
import { useSearchParams } from "react-router-dom";
import ProductTypeFilter from "@/components/filters/filterfields/ProductTypeFilter";
import { NumericFormat } from "react-number-format";
import MarkupPriceModal from "../components/MarkupPriceModal";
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
const MarkupPriceUpdate = () => {
  // const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const [tableData, setTableData] = useState<PriceListProductsData[]>([]);
  const [changedPriceModal, setChangedPriceModal] = useState<boolean>(false);
  const warehouseId = useAppSelector((state) => state.warehouse);
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const [selectedList, setSelectedList] = useLocalStorage<
    PriceListProductsData[]
  >("markupPriceList", []);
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
          dataIndex: "product",
          title: t("Mahsulot"),
          width: 300,
          onCell: (val) => {
            if (!val.parentData)
              return !val.price ? { className: "!bg-[#ffa5a5]" } : {};
            return {
              colSpan: 3,
              ...((val.productTypes?.find((item: any) =>
                item.products?.find((price: any) => !price.price)
              ) ||
                val.products?.find((price: any) => !price.price)) && {
                className: "!bg-[#ffa5a5]",
              }),
              // style: {
              //   backgroundColor: "#31b0ff0d",
              // },
            };
          },
          ellipsis: true,
        },
        {
          dataIndex: "oldPrice",
          title: t("Tan narxi"),
          width: 110,
          align: "center",
          render: (value) => {
            return value ? numberSpacing(value) + " $" : "";
          },
          onCell: sharedOnCell,
        },
        {
          dataIndex: "markupPrice",
          title: t("Qo'shimcha narx"),
          width: 110,
          align: "center",
          className: "flex justify-center",
          render: (value) => {
            return numberSpacing(value) + " $";
          },
          onCell: (record) => {
            if (record.parentData) {
              return { colSpan: 0 };
            }

            return {
              ...(!record.price ? { className: "!bg-[#ffa5a5]" } : {}),
              record,
              editable: true,
              selectedData: selectedList,
              dataIndex: "markupPrice",
              title: t("common.table.header.price"),
              handleSave,
            };
          },
        },
      ],
    },
  ];
  const { data, isLoading, isFetching, refetch, isSuccess } = useQuery({
    queryKey: ["markupPricePriceList", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<PaymentTransactionQueryProps>(
        `/producttype/getallproducttypeprice`,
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
          product: item.counterParty,
          children: item.productTypes.map((itemChild, indexChild) => ({
            ...itemChild,
            product: itemChild.productType,
            parentData: true,
            children: itemChild.products?.map(
              (itemChildLast, indexChildLast) => ({
                ...itemChildLast,
                oldPrice: itemChildLast.price,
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
  const handleSave = (row: PriceListProductsData) => {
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
  };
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
            <div className="w-[300px]">
              <ProductTypeFilter />
            </div>
            {user?.user.permissions.includes("MARKUP_PRICE_SET") && selectedList.length > 0 && (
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
              },
            },
          }}
        >
          <Table
            columns={tableColumnLabels}
            bordered
            components={{
              body: {
                cell: EditableCell,
              },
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
      {changedPriceModal && (
        <MarkupPriceModal
          data={selectedList}
          open={changedPriceModal}
          onClose={() => setChangedPriceModal(!changedPriceModal)}
          refetch={() => {
            setSelectedList([]);
            refetch();
          }}
        />
      )}
    </Fragment>
  );
};

export default MarkupPriceUpdate;
interface EditableCellProps {
  title: React.ReactNode;
  editable: boolean;
  dataIndex: keyof PriceListProductsData;
  selectedData: PriceListProductsData[];
  record: PriceListProductsData;
  handleSave: (record: PriceListProductsData) => void;
}
const EditableCell: React.FC<React.PropsWithChildren<EditableCellProps>> = ({
  title,
  editable,
  children,
  dataIndex,
  selectedData,
  record,
  handleSave,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState<number>();
  const inputRef = useRef<InputRef>(null);
  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
    }
  }, [editing]);

  const toggleEdit = (e: number) => {
    setEditing(!editing);
    setValue(e);
  };

  const save = async () => {
    try {
      if (value !== undefined) {
        handleSave({ ...record, markupPrice: value });
        setEditing(!editing);
      }
    } catch (errInfo) {}
  };

  let childNode = children;
  if (editable) {
    childNode = editing ? (
      <NumericFormat
        value={value}
        onChange={(e) => {
          setValue(Number(e.target.value.split(" ").join("")));
        }}
        getInputRef={inputRef}
        customInput={Input}
        onBlur={save}
        maxLength={6}
        onPressEnter={save}
        thousandsGroupStyle="thousand"
        decimalScale={0}
        thousandSeparator=" "
        style={{
          width: 100,
          fontSize: 14,
        }}
      />
    ) : (
      <div
        className={`editable-cell-value-wrap flex justify-center items-center ${
          selectedData.find((item) => item.key === record.key) &&
          "hover:border hover:border-border"
        } cursor-pointer rounded-sm h-[29px] w-[100px]`}
        style={{ paddingInlineEnd: 24 }}
        onClick={() => {
          if (selectedData.find((item) => item.key === record.key)) {
            toggleEdit(record.markupPrice ?? 0);
          }
        }}
      >
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};
