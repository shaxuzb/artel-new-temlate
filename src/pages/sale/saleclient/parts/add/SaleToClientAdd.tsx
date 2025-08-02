import useAxios from "@/hooks/useAxios";
import useLocalStorage from "@/hooks/useLocalStorage";
import { ProductSaleScannedData } from "@/interface/interface";
import TableScanBarcode from "@/pages/sale/saleclient/components/TableScanBarcode";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Divider, Input } from "antd";
import { Fragment, useEffect, useState } from "react";
import { FaBarcode } from "react-icons/fa6";
import { useSearchParams } from "react-router-dom";
import SalePayment from "./SalePayment";
import useNotification from "antd/es/notification/useNotification";
import { setDisableOrganization } from "@/store/features/disableOrganizationsSlice";
interface SearchSearchDataType {
  results: [
    {
      id: number;
      name: string;
      productTableId?: number;
      price: number;
      salePrice: number;
      product: string;
      productId: number;
      serialNumber: string;
    }
  ];
}
const SaleToClientAdd = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const exchangeRate = useAppSelector((state) => state.exchangeRate);
  const [notif, contextHolder] = useNotification();
  const dispatch = useAppDispatch();
  const [searchValue, setSearchValue] = useState<string>("");
  const [getPayments, setGetPayments] = useState<any>([]);

  const [isListVisible, setIsListVisible] = useState<boolean>(false);
  const [queryParams, setQueryParams] = useSearchParams();
  const axiosPrivate = useAxios();
  const [scannedData, setScannedData] = useLocalStorage<
    ProductSaleScannedData[]
  >(`scannedDatas${warehouseId}`, []);
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["serialSearch", queryParams.get("search")],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<SearchSearchDataType>(
        `/warehouse/searchproducttableinstore?searchValue=${queryParams.get(
          "search"
        )}`,
        {
          params: {
            warehouseId: warehouseId,
          },
        }
      );
      return data && data;
    },
    enabled: true,
    retry: false,
  });
  const handleAddSearial = (data: ProductSaleScannedData) => {
    if (scannedData.find((item) => item.id === data.id)) {
      notif.warning({
        message: "Mahsulot urilgan",
      });
    } else {
      setScannedData([
        ...scannedData,
        {
          ...data,
          productTableId: data.id,
          soldPrice: data.salePrice,
        },
      ]);
      notif.success({
        message: "Mahsulot qushildi",
      });
    }
  };
  useEffect(() => {
    const searchTimeout = setTimeout(() => {
      if (searchValue) {
        queryParams.set("search", searchValue);
        setQueryParams(queryParams, { replace: true });
      } else {
        queryParams.delete("search");
        setQueryParams(queryParams, { replace: true });
      }
    }, 300);

    return () => {
      clearTimeout(searchTimeout);
    };
  }, [searchValue]);
  useEffect(() => {
    dispatch(setDisableOrganization(true));
    return () => {
      dispatch(setDisableOrganization(false));
    };
  }, []);
  return (
    <div className="flex gap-6 h-[calc(100vh_-_100px)]">
      <div className="w-[70%] overflow-hidden relative bg-card-base h-full rounded-3xl py-5">
        <div className="px-5">
          <div className="flex justify-between ">
            <h1 className="text-color-base">Sotuv</h1>
            <div>
              <Button icon={<FaBarcode />} />
            </div>
          </div>
          <div className="mt-4">
            <div className="relative">
              <Input
                value={searchValue}
                onChange={(e) => {
                  setSearchValue(e.target.value);
                }}
                onFocus={() => setIsListVisible(true)}
                onBlur={() => setTimeout(() => setIsListVisible(false), 150)}
                type="text"
                placeholder="Mahsulot nomi yoki barkod"
                className="!py-3 placeholder:!text-[#cac9c9] !text-sm"
              />
              <div className="absolute top-1/2 right-6 -translate-y-1/2 h-7 w-7 flex justify-center items-center rounded-md text-lg">
                /
              </div>
              <div
                hidden={isListVisible ? false : true}
                className="w-full max-h-80 overflow-y-scroll top-[calc(100%_+_5px)] z-30 absolute bg-card-base !shadow-secondary-shadow shadow-sm"
              >
                {isLoading || isFetching ? (
                  <div className="flex justify-center items-center py-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-gray-900"></div>
                  </div>
                ) : data && data.results.length > 0 ? (
                  data?.results.map((item) => (
                    <Fragment key={item.id}>
                      <div
                        onClick={() => {
                          handleAddSearial({
                            ...item,
                            productTableId: item.productTableId ?? item.id,
                            soldPrice: item.salePrice,
                          });
                        }}
                        className={`flex justify-between items-center cursor-pointer hover:bg-bg-hover duration-100 rounded-md px-4 py-2 ${
                          scannedData.find(
                            (scannedId) => scannedId.id === item.id
                          )
                            ? "bg-card-base-active hover:!bg-card-base-active"
                            : ""
                        }`}
                      >
                        <div>
                          <h1 className="text-sm text-color-base">
                            {item.name}
                          </h1>
                          <p className="text-xs text-color-base">
                            {item.serialNumber}
                          </p>
                        </div>
                        <div>
                          <div className="text-sm text-color-base">
                            {numberSpacing(item.salePrice)} UZS
                          </div>
                        </div>
                      </div>
                      <Divider className=" !p-0 !m-0" />
                    </Fragment>
                  ))
                ) : (
                  <div className="flex justify-center items-center py-3">
                    <p className="text-sm text-gray-400 !mb-0">
                      Natija topilmadi
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center gap-3">
              {/* <Button className="rounded-full h-8 w-8">
              <FaPlus />
            </Button> */}
            </div>
          </div>
        </div>
        <div className="px-5">
          <TableScanBarcode
            notif={notif}
            warehouseId={warehouseId}
            tableData={scannedData}
            setTableData={setScannedData}
          />
        </div>
        <div className="absolute bottom-4 left-4 text-sm">
          Tannarx :{" "}
          {numberSpacing(scannedData.reduce((acc, arr) => acc + arr.price, 0))}
        </div>
        <div className="absolute bottom-4 right-4 text-sm">
          Hisoblangan to'lov :{" "}
          {numberSpacing(
            getPayments.reduce(
              (total: number, transaction: any) =>
                total +
                parseFloat(
                  transaction.currencyId === 1
                    ? transaction.amount / (exchangeRate ?? 1)
                    : transaction.amount
                ),
              0
            )
          )}
        </div>
      </div>
      <div className="w-[33%] py-5 px-4 bg-card-base h-full rounded-3xl flex flex-col justify-between">
        <SalePayment
          scannedData={scannedData}
          setScannedData={setScannedData}
          setGetPayments={setGetPayments}
        />
      </div>
      {contextHolder}
    </div>
  );
};

export default SaleToClientAdd;
