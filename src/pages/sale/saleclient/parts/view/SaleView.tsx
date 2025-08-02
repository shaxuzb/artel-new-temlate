import MainCard from "@/components/cards/MainCard";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import { SaleMainData, SaleMainTableChildData } from "@/interface/interface";
import { customDate, customProductStatus, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Spin, Table, TableColumnType } from "antd";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

const SaleView = () => {
  const axiosPrivate = useAxios();
  const params = useParams();
  const { t } = useTranslation();
  const tableColumnLabels: TableColumnType<SaleMainTableChildData>[] = [
    {
      dataIndex: "indexId",
      title: t("common.table.header.id"),
      align: "center",
      width: 50,
    },
    {
      dataIndex: "productType",
      title: t("Mahsulot turi"),
      width: 300,
      render: (value) => <LineClampCell text={value} />,
    },
    {
      dataIndex: "product",
      title: t("common.table.header.productName"),
      minWidth:50,
      render: (value) => <LineClampCell text={value} />,
    },
    {
      dataIndex: "serialNumber",
      title: t("common.table.header.serialNumber"),
      width: 200,
      align: "center"
    },
    {
      dataIndex: "sellingPrice",
      title: t("Sotuv narxi"),
      align: "center",
      minWidth: 140,

      render(value) {
        return numberSpacing(value) + " UZS";
      },
    },
    {
      dataIndex: "soldPrice",
      title: t("Sotilgan narxi"),
      align: "center",
      minWidth: 100,
      className: "text-nowrap",
      render(value) {
        return numberSpacing(value) + " UZS";
      },
    },

    {
      dataIndex: "organization",
      title: t("common.table.header.warehouse"),
      align: "center",
      minWidth: 100,
    },
  ];

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["saleDocument", params.id],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<SaleMainData>(
        `/sale/get/${params.id}`
      );
      return data && data;
    },
    enabled: !!params.id,
  });
  return (
    <Spin spinning={isFetching || isLoading}>
      <MainCard className="p-3">
        <div className="flex gap-10">
          <div data-key-tag="document-data">
            <header>
              <h2 className="text-xl text-color-base">Chiqim varag'i</h2>
            </header>
            <div className="mt-3 flex flex-col gap-2">
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Hujjat raqami:
                </span>
                <span className="description-value text-color-base">
                  {data?.docNumber}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Haridor:
                </span>
                <span className="description-value text-color-base">
                  {data?.storeClient}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Sana:
                </span>
                <span className="description-value text-color-base">
                  {customDate(data?.docDate)}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Sotuvchi:
                </span>
                <span className="description-value text-color-base">
                  {data?.storeEmployee}
                </span>
              </div>
              {/* <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Telefon raqami:
                </span>
                <span className="description-value text-color-base">{data?.n}</span>
              </div> */}
              <div className="flex items-center gap-3">
                <span className="description-label text-word-secondary">
                  Holati:
                </span>
                <span className="description-value text-color-base">
                  {customProductStatus(data?.statusId ?? 0)}
                </span>
              </div>
            </div>
          </div>
          <div data-key-tag="payment-types">
            <header>
              <h2 className="text-xl text-color-base">To'lovlar</h2>
            </header>
            <div className="mt-3 flex flex-col gap-2">
              {data?.payments.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <span className="description-label text-word-secondary">
                    {item.paymentSystemType}:
                  </span>
                  <span className="description-value text-color-base">
                    {numberSpacing(item.amount)}{" "}
                    {item.currencyId === 1 ? "UZS" : "$"}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div data-key-tag="payment-types">
            <header>
              <h2 className="text-xl text-color-base">Mijoz ma'lumotlari</h2>
            </header>
            <div className="mt-3 flex flex-col gap-2">
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Ismi:
                </span>
                <span className="description-value text-color-base">
                  {data?.storeClient}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Tel nomeri:
                </span>
                <span className="description-value text-color-base">
                  {data?.clientNumber}
                </span>
              </div>
            </div>
          </div>
        </div>
      </MainCard>
      <div className="mt-5">
        <Table
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data?.tables.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: item.id,
          }))}
          scroll={{ y: "calc(100vh - 290px)", x: "max-content" }}
          pagination={false}
          summary={(pageData) => {
            let totalSoldPrice = 0;
            let totalSellPrice = 0;

            pageData.forEach(({ soldPrice, sellingPrice }) => {
              totalSoldPrice += soldPrice;
              totalSellPrice += sellingPrice;
            });

            return (
              <Table.Summary fixed>
                <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold">
                  <Table.Summary.Cell colSpan={4} index={0}>
                    {t("common.table.header.total")}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={1}>
                    <span>{numberSpacing(totalSellPrice)} UZS</span>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={2}>
                    <span>{numberSpacing(totalSoldPrice)} UZS</span>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell
                    colSpan={1}
                    index={3}
                  ></Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </div>
    </Spin>
  );
};

export default SaleView;
