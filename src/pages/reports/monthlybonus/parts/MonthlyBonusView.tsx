import MainCard from "@/components/cards/MainCard";
import LineClampCell from "@/components/tables/components/LineClampCell";
import useAxios from "@/hooks/useAxios";
import useWindowSize from "@/hooks/useWindowSize";
import {
  MonthlyBonusViewChildData,
  MonthlyBonusViewData,
} from "@/interface/interface";
import { customDate, customState } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Spin, Table, TableColumnType } from "antd";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

const MonthlyBonusView = () => {
  const axiosPrivate = useAxios();
  const params = useParams();
  const { height } = useWindowSize();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const tableColumnLabels: TableColumnType<MonthlyBonusViewChildData>[] = [
    {
      dataIndex: "indexId",
      title: "T/r",
      width: 50,
      align: "center",
    },
    {
      dataIndex: "product",
      title: t("common.table.header.productName"),
      width: 400,
      render: (val) => <LineClampCell text={val} />,
    },
    {
      dataIndex: "sapCode",
      title: t("common.table.header.sapCode"),
      width: 200,
      align: "center",
    },
    {
      dataIndex: "standardDiscount",
      title: t("Standart bonus"),
      width: 100,
      align: "center",
    },
    {
      dataIndex: "extraDiscount",
      title: t("Extra bonus"),
      align: "center",
      width: 200,
      render(value) {
        return value + " $";
      },
    },
  ];

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["documentViewOrder", params.id],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<MonthlyBonusViewData>(
        `/productbonusbycategory/get/${params.id}`
      );
      return data && data;
    },
    enabled: !!params.id,
  });
  return (
    <Spin spinning={isFetching || isLoading}>
      <MainCard className="p-3 relative">
        <div>
          <div>
            <header>
              <h2 className="text-xl text-color-base">Hujjat varag'i</h2>
            </header>
            <div className="mt-3 flex flex-col gap-2">
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Hujjat nomi:
                </span>
                <span className="description-value text-color-base">
                  {data?.bonusName}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Boshlanish sana:
                </span>
                <span className="description-value text-color-base">
                  {customDate(data?.startDate)}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="description-label text-word-secondary">
                  Tugash sana:
                </span>
                <span className="description-value text-color-base">
                  {customDate(data?.endDate)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="description-label text-word-secondary">
                  Holati:
                </span>
                <span className="description-value text-color-base">
                  {customState(data?.stateId ?? 0)}
                </span>
              </div>
            </div>
          </div>
          <div className="absolute right-2 bottom-2">
            <Button
              onClick={() => {
                navigate(
                  `report-bonus?startDate=${dayjs(data?.startDate).format(
                    "YYYY-MM-DD"
                  )}&endDate=${dayjs(data?.endDate).format("YYYY-MM-DD")}`
                );
              }}
              type="default"
              color="green"
              variant="solid"
            >
              Hisobotga utish
            </Button>
          </div>
        </div>
      </MainCard>
      <div className="mt-5">
        <Table
          virtual
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={data?.tables.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: item.id,
          }))}
          scroll={{ y: height - 320, x: "max-content" }}
          pagination={false}
          // summary={(pageData) => {
          //   let totalAllPrice = 0;
          //   let totalCount = 0;

          //   pageData.forEach(({ price, quantity }) => {
          //     totalAllPrice += price;
          //     totalCount += quantity;
          //   });

          //   return (
          //     <Table.Summary fixed>
          //       <Table.Summary.Row className="[&>td]:!py-2 [&>td]:!font-semibold">
          //         <Table.Summary.Cell colSpan={3} index={0}>
          //           {t("common.table.header.total")}
          //         </Table.Summary.Cell>
          //         <Table.Summary.Cell className="text-center" index={2}>
          //           {totalCount}
          //         </Table.Summary.Cell>
          //         <Table.Summary.Cell className="text-center" index={1}>
          //           <span>{numberSpacing(totalAllPrice)} $</span>
          //         </Table.Summary.Cell>
          //       </Table.Summary.Row>
          //     </Table.Summary>
          //   );
          // }}
        />
      </div>
    </Spin>
  );
};

export default MonthlyBonusView;
