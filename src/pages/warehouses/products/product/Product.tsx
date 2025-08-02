import ActionColumn from "@/components/actions/ActionColumns";
import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import useAxios from "@/hooks/useAxios";
import { AuthToken, ProductData } from "@/interface/interface";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType, Tag, Tooltip } from "antd";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
interface ProductQueryProps {
  results: ProductData[];
}
const Product = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const { t } = useTranslation();
  const axios = useAxios();
  const tableColumnLabels: TableColumnType<ProductData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "name",
      title: t("common.table.header.name"),
      render(value, record) {
        return user?.user.permissions.includes("PRODUCT_UPDATE") ? (
          <Link
            to={`edit/${record.id}`}
            className=" line-clamp-1 text-ellipsis overflow-hidden"
          >
            {value}
          </Link>
        ) : (
          value
        );
      },
    },
    {
      dataIndex: "description",
      title: t("common.table.header.description"),
      width: 200,
      render(value) {
        return (
          <Tooltip title={value} placement="topLeft" autoAdjustOverflow>
            <span className=" line-clamp-1 text-ellipsis overflow-hidden">
              {value ? value : "-"}
            </span>
          </Tooltip>
        );
      },
    },
    {
      dataIndex: "state",
      title: t("common.table.header.status"),
      width: 100,
      render(value, record) {
        return (
          <Tag color={record.stateId === 1 ? "green" : "red"}>{value}</Tag>
        );
      },
    },
  ];
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["products", warehouseId],
    queryFn: async () => {
      const { data } = await axios.get<ProductQueryProps>(
        `/producttype/getall`,
        {
          params: {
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
  const hasActions =
    user?.user.permissions.includes("PRODUCT_UPDATE") ||
    user?.user.permissions.includes("PRODUCT_DELETE");

  const columns: TableColumnType<ProductData>[] = hasActions
    ? [
        ...tableColumnLabels,
        {
          dataIndex: "actions",
          title: t("common.table.header.action"),
          align: "center",
          width: 200,
          render: (_, record) => (
            <ActionColumn
              record={record}
              deletePath="producttype"
              permissions={user?.user.permissions || []}
              refetch={refetch}
              permissionsCode={{
                deleteCode: "PRODUCT_UPDATE",
                editCode: "PRODUCT_DELETE",
              }}
            />
          ),
        },
      ]
    : tableColumnLabels;
  useEffect(() => {
    dispatch(setTopTitle(t("common.warehouses.products.product.title")));
  }, [dispatch, t]);
  return (
    <div className="w-full">
      <MainHeaderCard
        onRefresh={refetch}
        add={{
          isModal: false,
          permission: "PRODUCT_CREATE",
        }}
      />
      <MainCard className="rounded-lg bg-white relative">
        <Table
          columns={columns}
          loading={isLoading || isFetching}
          dataSource={data}
          scroll={{ y: "calc(100vh - 200px)", x: "max-content" }}
          pagination={false}
        />
      </MainCard>
    </div>
  );
};

export default Product;
