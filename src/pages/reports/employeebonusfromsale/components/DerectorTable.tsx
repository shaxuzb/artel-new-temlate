import {
  StoreProfitReportChildData,
  StoreProfitReportDirectorData,
} from "@/interface/interface";
import { numberSpacing } from "@/utils/utils";
import { ConfigProvider, Table, TableColumnsType, Tag } from "antd";
import { FC } from "react";
import { useTranslation } from "react-i18next";
interface DerectorTableProps {
  isLoading: boolean;
  isFetching: boolean;
  data: StoreProfitReportDirectorData[];
}
const DerectorTable: FC<DerectorTableProps> = (props) => {
  const { data, isFetching, isLoading } = props;
  const { t } = useTranslation();
  const tableColumnLabels: TableColumnsType<StoreProfitReportDirectorData> = [
    {
      dataIndex: "name",
      title: t("Nomi"),
      fixed: "left",
      width: 200,
      className: "text-nowrap",
      onCell: (val) => {
        if (val.parentData) {
          return {
            align: "left",
          };
        } else {
          return {
            align: "center",
          };
        }
      },
    },
    {
      dataIndex: "role",
      title: t("Lavozim"),
      width: 140,
      align: "center",
    },
    {
      dataIndex: "salePrice",
      title: t("Jami sotuv narxi"),
      width: 150,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
    },
    {
      dataIndex: "purchaseBonus",
      title: t("Yetkazib beruvchi bonus"),
      width: 150,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
    },
    {
      dataIndex: "saleProfit",
      title: t("Sotuvdan foyda"),
      width: 130,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
    },
    {
      dataIndex: "bonusPercent",
      title: t("Sotuv bonus(%)"),
      width: 130,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {numberSpacing(value) + " %"}
          </span>
        );
      },
    },
    {
      dataIndex: "bonus",
      title: t("Summa"),
      width: 200,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
    },
  ];
  const tableColumnChildLabels: TableColumnsType<StoreProfitReportChildData> = [
    {
      dataIndex: "product",
      title: t("Mahsulot"),
      fixed: "left",
      width: 300,
      ellipsis: true,
    },
    {
      dataIndex: "client",
      title: t("Mijoz"),
      fixed: "left",
      width: 150,
      align: "center",
      ellipsis: true,
    },
    {
      dataIndex: "quantity",
      title: t("Miqdori"),
      width: 100,
      align: "center",
    },
    {
      dataIndex: "purchasePrice",
      title: t("Tannarxi"),
      width: 150,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
    },
    {
      dataIndex: "salePrice",
      title: t("Sotuv narxi"),
      width: 150,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
    },
    {
      dataIndex: "purchaseBonus",
      title: t("Yetkazib beruvchi bonus"),
      width: 130,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
    },
    {
      dataIndex: "saleProfit",
      title: t("Sotuvdan foyda"),
      width: 130,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
    },
    {
      dataIndex: "bonusPercent",
      title: t("Sotuv bonus(%)"),
      width: 120,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {numberSpacing(value) + " %"}
          </span>
        );
      },
    },
    {
      dataIndex: "bonusPercent",
      title: t("Sotuv bonus(%)"),
      width: 120,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {numberSpacing(value) + " %"}
          </span>
        );
      },
    },
    {
      dataIndex: "custom",
      title: t("Foyda turi"),
      width: 200,
      align: "center",
      render: (_, record) => {
        return (
          <div className="flex flex-wrap gap-y-1 justify-center items-center">
            <Tag color={record.byBonus ? "green" : "#989898"}>Bonusdan</Tag>
            <Tag color={record.bySale ? "orange" : "#989898"}>Sotuvdan</Tag>
          </div>
        );
      },
    },
    {
      dataIndex: "bonus",
      title: t("Bonus"),
      width: 100,
      align: "center",
      render: (value) => {
        return (
          <span className={`${value < 0 && "text-[#F44336]"}`}>
            {value ? numberSpacing(value) + " $" : ""}
          </span>
        );
      },
    },
  ];
  return (
    <Table
      columns={tableColumnLabels}
      bordered
      expandable={{
        expandedRowRender: (e) => {
          if (!e.renderExpand) return <div className="hidden"></div>;
          return (
            <ConfigProvider
              theme={{
                components: {
                  Table: {
                    headerBg: "#989898",
                    cellPaddingBlock: 5,
                    borderRadiusLG: 0,
                    lineHeight: 1,
                    headerColor: "#fff",
                  },
                },
              }}
            >
              <Table
                columns={tableColumnChildLabels}
                bordered
                dataSource={e.sales.map((itemParent, indexParent) => ({
                  ...itemParent,
                  indexId: indexParent + 1,
                }))}
                scroll={{ x: "100%" }}
                className="!my-3"
                pagination={false}
              />
            </ConfigProvider>
          );
        },
        columnWidth: 20,
      }}
      loading={isLoading || isFetching}
      dataSource={
        data
          ? data.map((item, index) => ({
              ...item,
              parentData: true,
              role: "Direktor",
              children: item.managers.map((itemManag, indexManag) => ({
                ...itemManag,
                key: `${index + 100}${indexManag + 1}`,
                role: "Menejer",
                renderExpand: true,
              })),
              key: `${index + 100}`,
            }))
          : []
      }
      scroll={{ y: "calc(100vh - 260px)", x: "100%" }}
      pagination={false}
    />
  );
};

export default DerectorTable;
