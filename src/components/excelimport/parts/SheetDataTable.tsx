import MainCard from "@/components/cards/MainCard";
import useWindowSize from "@/hooks/useWindowSize";
import { Table, TableColumnType } from "antd";
import { FC } from "react";
interface SelectableSheetDataProps {
  excelData: any[];
}
const SheetDataTable: FC<SelectableSheetDataProps> = (props) => {
  const {height}= useWindowSize()
  const { excelData } = props;
  const tableColumnLabels: TableColumnType<any>[] = Object.keys(
    excelData[0] || {}
  ).map((key, index) => ({
    dataIndex: key,
    title: key,
    width: index === 0 ? 50 : 100,
    align: "center",
    ellipsis: true,
  }));

  return (
      <MainCard className="rounded-lg relative">
        <Table
          columns={tableColumnLabels}
          dataSource={excelData?.map((item, index) => ({
            ...item,
            indexId: index + 1,
            key: index + 1,
          }))}
          bordered
          virtual
          scroll={{ y: height - 400,}}
          pagination={false}
        />
      </MainCard>
  );
};

export default SheetDataTable;
