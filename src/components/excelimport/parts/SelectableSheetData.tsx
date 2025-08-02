import MainCard from "@/components/cards/MainCard";
import LineClampCell from "@/components/tables/components/LineClampCell";
import { Button, ConfigProvider, Table, TableColumnType } from "antd";
import { FC, useState } from "react";
import SelectKeySheet from "./SelectKeySheet";
import { selectBoxOptions } from "@/interface/interface";
interface SelectableSheetDataProps {
  excelData: any[];
  setData: React.Dispatch<React.SetStateAction<any[]>>;
  selectBoxOptions: selectBoxOptions[];
  setSelectBoxOptions: React.Dispatch<React.SetStateAction<selectBoxOptions[]>>;
}
const SelectableSheetData: FC<SelectableSheetDataProps> = (props) => {
  const { excelData, setData,selectBoxOptions, setSelectBoxOptions} = props;
  const [newData, setNewData] = useState<any[]>([]);
  const tableColumnLabels: TableColumnType<any>[] = Object.keys(
    excelData[0] || {}
  ).map((key, index) => ({
    dataIndex: key,
    title: key,
    width: index === 0 ? 50 : 230,
    align: "center",
    render: (value: any) => <LineClampCell text={value} />,
  }));
 
  const handleChangeSelectBox = (value: string, type: string) => {
    setSelectBoxOptions((prev) =>
      prev.map((option) =>
        option.code === value ? { ...option, disabled: true } : option
      )
    );

    setNewData((prevData) =>
      excelData.map((item, i) => ({
        ...prevData[i],
        [value]: item[type],
      }))
    );
  };
  const handleClearSelectBox = (value: string) => {
    setSelectBoxOptions((prev) =>
      prev.map((option) =>
        option.code === value ? { ...option, disabled: false } : option
      )
    );

    setNewData((prevData) =>
      prevData.map((item) => {
        const newItem = { ...item };
        delete newItem[value];
        return newItem;
      })
    );
  };
  const handleSaveData = () => {
    const finalData = newData.map((item, index) => ({
      ...item,
      indexId: index + 1, 
    }));
    setData(finalData);
  };
  return (
    <div>
      <MainCard className="rounded-lg relative">
        <ConfigProvider
          theme={{
            components: {
              Table: {
                fontSize: 15,
                cellFontSize: 12,
              },
            },
          }}
        >
          <Table
            columns={tableColumnLabels}
            dataSource={excelData?.slice(0, 5).map((item, index) => ({
              ...item,
              indexId: index + 1,
              key: index + 1,
            }))}
            className="excel-table"
            pagination={false}
            summary={() => {
              return (
                <Table.Summary fixed>
                  <Table.Summary.Row>
                    {tableColumnLabels.map((column, index) => (
                      <Table.Summary.Cell
                        key={column.dataIndex}
                        index={column.dataIndex}
                        align="center"
                      >
                        {column.dataIndex !== "indexId" && index !== 0 ? (
                          <SelectKeySheet
                            column={column}
                            handleChangeSelectBox={handleChangeSelectBox}
                            handleClearSelectBox={handleClearSelectBox}
                            selectBoxOptions={selectBoxOptions}
                          />
                        ) : (
                          <span></span>
                        )}
                      </Table.Summary.Cell>
                    ))}
                  </Table.Summary.Row>
                </Table.Summary>
              );
            }}
          />
        </ConfigProvider>
      </MainCard>
      <div className="mt-5 flex justify-center items-center">
        <Button
          type="primary"
          disabled={selectBoxOptions.some((item) => !item.disabled)}
          size="large"
          onClick={() => handleSaveData()}
        >
          Saqlash
        </Button>
      </div>
    </div>
  );
};

export default SelectableSheetData;
