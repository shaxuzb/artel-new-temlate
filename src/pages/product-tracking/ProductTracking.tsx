import MainCard from "@/components/cards/MainCard";
import useAxios from "@/hooks/useAxios";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Button, Form, Input, Space, Table, TableColumnType } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ProductTrackingData } from "@/interface/interface";
import { customProductStatus } from "@/utils/utils";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { FaSearch } from "react-icons/fa";
import { Link, useSearchParams } from "react-router-dom";
import LineClampCell from "@/components/tables/components/LineClampCell";

interface BankDataQueryProps {
  productTableHistories: ProductTrackingData[];
}
const ProductTracking = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const { t } = useTranslation();
  const axios = useAxios();
  const [value, setValue] = useState<string>("");
  const [searchParams, setSearchParams] = useSearchParams();
  const tableColumnLabels: TableColumnType<ProductTrackingData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "docNumber",
      title: t("Nomi"),
      width: 200,
      render: (value, record) => {
        return (
          <Link
            to={
              record.actionTypeId === 1
                ? `/main/purchase/purchases/shop/${record.docId}`
                : record.actionTypeId === 4
                ? `/main/sale/expense-product/view/${record.docId}`
                : ""
            }
          >
            {value}
          </Link>
        );
      },
    },
    {
      dataIndex: "product",
      title: t("common.table.header.description"),
      width: 200,
    },
    {
      dataIndex: "from",
      title: t("common.table.header.status"),
      width: 200,
      align: "center",
    },
    {
      dataIndex: "sendTo",
      title: t("common.table.header.status"),
      width: 200,
      align: "center",
    },
    {
      dataIndex: "description",
      title: t("common.table.header.status"),
      width: 200,
      align: "center",
      render: (val) => <LineClampCell text={val} />,
    },
    {
      dataIndex: "statusId",
      title: t("common.table.header.status"),
      width: 200,
      align: "center",
      render: (val) => {
        return customProductStatus(val);
      },
    },
  ];
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["getbyserialnumber", warehouseId, searchParams.toString()],
    queryFn: async () => {
      const { data } = await axios.get<BankDataQueryProps>(
        `/producttable/getbyserialnumber`,
        {
          params: {
            ...Object.fromEntries(new URLSearchParams(searchParams)),
            warehouseId: warehouseId,
          },
        }
      );
      return (
        data &&
        data.productTableHistories.map((item, index) => ({
          ...item,
          indexId: index + 1,
          key: item.id,
        }))
      );
    },
    enabled: !!searchParams.get("serialNumber"),
  });
  const dispatch = useAppDispatch();
  const handleSubmit = () => {
    if (value === "") {
      searchParams.delete("serialNumber", value);
      setSearchParams(searchParams, { replace: true });
    } else {
      searchParams.set("serialNumber", value);
      setSearchParams(searchParams, { replace: true });
    }
  };
  useEffect(() => {
    if (searchParams.get("serialNumber")) {
      setValue(searchParams.get("serialNumber") ?? "");
    }
  }, [searchParams]);
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.role.title")));
  }, [dispatch, t]);

  return (
    <div className="w-full">
      <div>
        <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
          <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-center items-center">
            <div className="w-full ">
              <div className="max-w-[600px] m-auto">
                <Form onFinish={handleSubmit}>
                  <Space.Compact size="middle" className="!w-full">
                    <Input
                      addonBefore={<FaSearch />}
                      value={value}
                      onChange={(e) => {
                        if (e.target.value === "") {
                          searchParams.delete("serialNumber", value);
                          setSearchParams(searchParams, { replace: true });
                        }
                        setValue(e.target.value);
                      }}
                      placeholder="Seriya raqam kiriting"
                      style={{}}
                    />
                    {/* <Button variant="solid" color="gold" icon={<FaCamera />} /> */}
                    <Button variant="solid" color="blue" htmlType="submit">
                      Qidirish
                    </Button>
                  </Space.Compact>
                </Form>
              </div>
            </div>
          </MainCard>
        </div>
      </div>
      <MainCard className="rounded-lg relative">
        <Table
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data}
          scroll={{ y: "calc(100vh - 270px)" }}
          pagination={{
            style: { padding: "0 16px" },
            defaultPageSize: 10,
            showTotal: (total) => `Jami ${total} ta`,

            showSizeChanger: true,
            position: ["bottomRight"],
            pageSizeOptions: ["10", "20", "50", "100", "300"],
          }}
        />
      </MainCard>
    </div>
  );
};

export default ProductTracking;
