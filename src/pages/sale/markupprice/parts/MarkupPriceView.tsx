import MainCard from "@/components/cards/MainCard";
import useAxios from "@/hooks/useAxios";
import { ReassessmentChildData, ReassessmentData } from "@/interface/interface";
import { customDate, numberSpacing } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Spin, Table, TableColumnType } from "antd";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

const MarkupPriceView = () => {
  const axiosPrivate = useAxios();
  const params = useParams();
  const { t } = useTranslation();

  const tableColumnLabels: TableColumnType<ReassessmentChildData>[] = [
    {
      dataIndex: "indexId",
      title: "T/r",
      width: 70,
    },
    {
      dataIndex: "product",
      title: t("common.table.header.productName"),
      minWidth: 200,
      width: 300,
    },
    {
      dataIndex: "sapCode",
      title: t("common.table.header.sapCode"),
      width: 200,
    },
    {
      dataIndex: "markupPrice",
      title: t("Qo'shimcha narx"),
      align: "center",
      width: 100,
      render(value) {
        return value + " $";
      },
    },
  ];

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["documentViewMarkupprice", params.id],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<ReassessmentData>(
        `markupprice/get/${params.id}`
      );
      return data && data;
    },
    enabled: !!params.id,
  });
  return (
    <Spin spinning={isFetching || isLoading}>
      <MainCard className="p-3">
        <div>
          <div>
            <header>
              <h2 className="text-xl text-color-base">Hujjat varag'i</h2>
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
                  Sana:
                </span>
                <span className="description-value text-color-base">
                  {customDate(data?.docDate)}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Holati:
                </span>
                <span className="description-value text-color-base">
                  {data?.state}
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
          dataSource={data?.markupPriceTables.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: item.id,
          }))}
          scroll={{ y: "calc(100vh - 330px)", x: "max-content" }}
          pagination={false}
          summary={(pageData) => {
            let totalMarkupPrice = 0;

            pageData.forEach(({ markupPrice }) => {
              totalMarkupPrice += markupPrice;
            });

            return (
              <Table.Summary fixed>
                <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold">
                  <Table.Summary.Cell colSpan={3} index={0}>
                    {t("common.table.header.total")}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell className="text-center" index={2}>
                    {numberSpacing(totalMarkupPrice)} $
                  </Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </div>
    </Spin>
  );
};

export default MarkupPriceView;
