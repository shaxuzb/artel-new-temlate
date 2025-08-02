import useAxios from "@/hooks/useAxios";
import { PriceListProductsData, ProductSaleScannedData } from "@/interface/interface";
import BarcodeScannerOptimized from "@/pages/purchase/productincome/components/BarcodeScannerOptimized";
import { numberSpacing } from "@/utils/utils";
import { Button, Input, InputRef, Table, TableColumnType } from "antd";
import { NotificationInstance } from "antd/es/notification/interface";
import { FC, Fragment, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { MdDelete } from "react-icons/md";
import { NumericFormat } from "react-number-format";
interface ProdcutAcceptTableProps {
  tableData: ProductSaleScannedData[];
  setTableData: React.Dispatch<React.SetStateAction<ProductSaleScannedData[]>>;
  warehouseId: number | null;
  notif: NotificationInstance;
}
interface SearialDataQueryProps {
  results: ProductSaleScannedData[];
}

interface EditableCellProps {
  title: React.ReactNode;
  editable: boolean;
  dataIndex: keyof ProductSaleScannedData;
  selectedData: PriceListProductsData[];
  record: ProductSaleScannedData;
  handleSave: (record: ProductSaleScannedData) => void;
}
const TableScanBarcode: FC<ProdcutAcceptTableProps> = (props) => {
  const { tableData, setTableData, warehouseId, notif } = props;
  const { t } = useTranslation();
  const axiosPrivate = useAxios();
  const tableColumnLabels: TableColumnType<ProductSaleScannedData>[] = [
    { dataIndex: "indexId", title: t("common.table.header.id"), width: 80 },
    {
      dataIndex: "name",
      title: t("common.table.header.productName"),
    },
    {
      dataIndex: "serialNumber",
      title: t("common.table.header.sapCode"),
      width: 200,
    },
    {
      dataIndex: "soldPrice",
      title: t("common.table.header.price"),
      align: "center",
      width: 200,
      render(value) {
        return numberSpacing(value) + " UZS";
      },
      onCell: (record: ProductSaleScannedData) => ({
        record,
        editable: true,
        dataIndex: "soldPrice",
        title: t("common.table.header.price"),
        handleSave,
      }),
    },
    {
      dataIndex: "actions",
      title: t("common.table.header.action"),
      width: 150,
      align: "center",
      render(_, record) {
        return (
          <Button
            onClick={() => handleDelete(record.id)}
            type="text"
            icon={<MdDelete className="!text-red-800" />}
          />
        );
      },
    },
  ];
  const handleScan = async (barcode: string) => {
    const scannedCode = barcode.replace(/Shift|Alt/g, "").toUpperCase();
    const { data } = await axiosPrivate.get<SearialDataQueryProps>(
      `/warehouse/searchproducttableinstore?searchValue=${scannedCode}`,
      {
        params: {
          warehouseId: warehouseId,
        },
      }
    );
    if (data && data.results) {
      if (data.results.length > 0) {
        if (tableData.find((item) => item.id === data.results[0].id)) {
          notif.warning({
            message: "Mahsulot urilgan",
          });
        } else {
          setTableData([
            ...tableData,
            {
              ...data.results[0],
              productTableId: data.results[0].id,
              soldPrice: data.results[0].salePrice,
            },
          ]);
          notif.success({
            message: "Mahsulot qushildi",
          });
        }
      }
    }
  };
  const handleDelete = (id: number) => {
    const filtered = tableData.filter((item) => item.id !== id);

    setTableData(filtered);
  };
  const handleSave = (row: ProductSaleScannedData) => {
    const newData = [...tableData];
    const index = newData.findIndex((item) => row.id === item.id);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    setTableData(newData);
  };
  return (
    <Fragment>
      <BarcodeScannerOptimized onScan={(code) => handleScan(code)} />
      <Table
        components={{
          body: {
            cell: EditableCell,
          },
        }}
        columns={tableColumnLabels}
        dataSource={tableData.map((item, index) => ({
          ...item,
          indexId: index + 1,
          key: item.id,
        }))}
        scroll={{ y: "calc(100vh - 360px)", x: "max-content" }}
        pagination={false}
        summary={(pageData) => {
          const totalAllPrice = pageData.reduce(
            (total, { soldPrice }) => total + soldPrice,
            0
          );
          return (
            <Table.Summary fixed>
              <Table.Summary.Row className="[&>td]:!py-2 [&>td]:font-semibold !rounded-4xl">
                <Table.Summary.Cell className=" !text-lg" colSpan={3} index={0}>
                  {t("common.table.header.total")}
                </Table.Summary.Cell>
                <Table.Summary.Cell className="text-center !text-lg" index={1}>
                  <span>{numberSpacing(totalAllPrice)} UZS</span>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={2}></Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          );
        }}
      />
    </Fragment>
  );
};
export default TableScanBarcode;

const EditableCell: React.FC<React.PropsWithChildren<EditableCellProps>> = ({
  title,
  editable,
  children,
  dataIndex,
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
        handleSave({ ...record, soldPrice: value });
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
        onPressEnter={save}
        thousandsGroupStyle="thousand"
        decimalScale={0}
        thousandSeparator=" "
        style={{
          fontSize: 14,
        }}
      />
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{ paddingInlineEnd: 24 }}
        onClick={() => {

            toggleEdit(record.soldPrice);
        }}
      >
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};
