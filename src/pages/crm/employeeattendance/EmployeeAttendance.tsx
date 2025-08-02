import MainCard from "@/components/cards/MainCard";
import MainHeaderCard from "@/components/cards/MainHeaderCard";
import MonthDateFilter from "@/components/filters/filterfields/MonthDateFilter";
import useAxios from "@/hooks/useAxios";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Table, TableColumnType } from "antd";
import dayjs from "dayjs";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
interface AttendanceData {
  dailyAttendance: {
    date: string;
    employees: {
      events: {
        eventName: string;
        time: string | null;
      }[];
      name: string;
    }[];
  }[];
  monthlySummary: {
    expectedWorkingHours: string;
    lateHours: string;
    name: string;
    totalWorkedHours: string;
  }[];
}
const EmployeeAttendance = () => {
  const { t } = useTranslation();
  const axiosPrivate = useAxios();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["employeeAttendance", searchParams.toString()],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<AttendanceData>(
        `employeeattendance/getattendancebymonth?&warehouseId=1`,
        {
          params: {
            ...(!!searchParams.get("monthDate")
              ? {
                  month: dayjs(searchParams.get("monthDate")).format("MM"),
                  year: dayjs(searchParams.get("monthDate")).format("YYYY"),
                }
              : {
                  month: dayjs().format("MM"),
                  year: dayjs().format("YYYY"),
                }),
          },
        }
      );
      return data && data;
    },
    enabled: true,
  });

  const tableColumnLabels: TableColumnType<any>[] = [
    {
      dataIndex: "id",
      title: t("common.table.header.id"),
      width: 60,
      render: (_, record) => `${Math.floor(record.id / 4) + 1}`,
      onCell: (record) => ({
        rowSpan: record.id % 4 === 0 ? 4 : 0,
        className: "!border-b-[1px] !border-b-[#000]",
      }),
      onHeaderCell: () => {
        return {
          className: "!border-b-[1px] !border-b-[#000]",
        };
      },
      fixed: "left",
    },
    {
      dataIndex: "name",
      title: t("Hodim"),
      width: 200,
      render: (_, record) => `${record.name}`,
      onCell: (record) => ({
        rowSpan: record.id % 4 === 0 ? 4 : 0,
        className: "!border-b-[1px] !border-b-[#000]",
      }),
      onHeaderCell: () => {
        return {
          className: "!border-b-[1px] !border-b-[#000]",
        };
      },
      fixed: "left",
    },
    {
      dataIndex: "event",
      title: t("Amallar"),
      onHeaderCell: () => {
        return {
          className: "!border-b-[1px] !border-b-[#000]",
        };
      },
      onCell: (record) => {
        return record.id % 4 === 3
          ? { className: "!border-b-[1px] !border-b-[#000]" }
          : {};
      },
      width: 200,
      fixed: "left",
    },
    ...(data?.dailyAttendance
      ? data.dailyAttendance.map(
          (item, i) =>
            ({
              dataIndex: `time${i + 1}`,
              title: dayjs(item.date).format("DD.MM"),
              align: "center",
              onHeaderCell: () => {
                return {
                  className: "!border-b-[1px] !border-b-[#000]",
                };
              },
              render: (value, _, index) => {
                const toDate = (timeStr: string) =>
                  new Date(`1970-01-01T${timeStr}:00`);

                const thresholds = ["08:30", "13:00", "14:00", "18:00"];
                const obj: { children: string; props: { className?: string } } =
                  {
                    children: value || "-",
                    props: {},
                  };

                const threshold = thresholds[index % 4];
                const valueDate = toDate(value || "-");
                const thresholdDate = toDate(threshold);
                if (valueDate) {
                  if (index % 4 === 0 || index % 4 === 2) {
                    // For 08:30 and 14:00 — green if earlier, red if later
                    obj.props.className =
                      valueDate <= thresholdDate
                        ? "!bg-[#02df5a7b]"
                        : valueDate > thresholdDate
                        ? "!bg-[#df02027b]"
                        : ``;
                  } else {
                    // For 13:00 and 18:00 — green if equal or later, red if earlier
                    obj.props.className =
                      valueDate >= thresholdDate
                        ? `!bg-[#02df5a7b] ${
                            index % 4 === 3 &&
                            "!border-b-[1px] !border-b-[#000]"
                          } `
                        : valueDate < thresholdDate
                        ? `!bg-[#df02027b] ${
                            index % 4 === 3 &&
                            "!border-b-[1px] !border-b-[#000]"
                          }`
                        : `${
                            index % 4 === 3 &&
                            "!border-b-[1px] !border-b-[#000]"
                          }`;
                  }
                }

                return obj;
              },

              width: 80,
              className:
                dayjs().format("DD.MM") === dayjs(item.date).format("DD.MM") &&
                "today bg-[#3dbeff1e]",
            } as TableColumnType)
        )
      : []),
    {
      dataIndex: "expectedWorkingHours",
      title: t("Ishlagan"),
      onHeaderCell: () => {
        return {
          className: "!border-b-[1px] !border-b-[#000]",
        };
      },

      width: 100,
      render: (_, record) => `${record.expectedWorkingHours}`,
      onCell: (record) => ({
        rowSpan: record.id % 4 === 0 ? 4 : 0,
        className: "!border-b-[1px] !border-b-[#000]",
      }),
      fixed: "right",
      align: "center",
    },
    {
      dataIndex: "lateHours",
      title: t("Kech qolgan"),
      width: 100,
      onHeaderCell: () => {
        return {
          className: "!border-b-[1px] !border-b-[#000]",
        };
      },
      render: (_, record) => `${record.lateHours}`,
      onCell: (record) => ({
        rowSpan: record.id % 4 === 0 ? 4 : 0,
        className: "!border-b-[1px] !border-b-[#000]",
      }),
      fixed: "right",
      align: "center",
    },
    {
      dataIndex: "totalWorkedHours",
      title: t("Jami ishlagan"),
      width: 100,
      onHeaderCell: () => {
        return {
          className: "!border-b-[1px] !border-b-[#000]",
        };
      },
      render: (_, record) => `${record.totalWorkedHours}`,
      onCell: (record) => ({
        rowSpan: record.id % 4 === 0 ? 4 : 0,
        className: "!border-b-[1px] !border-b-[#000]",
      }),
      fixed: "right",
      align: "center",
    },
  ];

  const result: any = [];

  data?.dailyAttendance.forEach((day, dateIndex) => {
    day.employees.forEach((employee) => {
      employee.events.forEach((event) => {
        // Har bir (name, eventName) uchun mavjud bo'lgan entryni topamiz
        let existing = result.find(
          (item: any) =>
            item.name === employee.name && item.event === event.eventName
        );

        if (!existing) {
          // Agar yo'q bo'lsa, yangisini qo'shamiz
          existing = {
            id: result.length,
            name: employee.name,
            event: event.eventName,
          };
          result.push(existing);
        }

        // Sana ketma-ketligi bo‘yicha time1, time2, time3... qo‘shamiz
        existing[`time${dateIndex + 1}`] = event.time;
      });
    });
  });
  result.map((item: any) => {
    if (item.name) {
      const stat = data?.monthlySummary.find((s) => s.name === item.name);
      if (stat) {
        item.lateHours = stat.lateHours;
        item.totalWorkedHours = stat.totalWorkedHours;
        item.expectedWorkingHours = stat.expectedWorkingHours;
      }
    }
  });
  useEffect(() => {
    setTimeout(() => {
      const table = document.querySelector(".ant-table-body");
      const thElements = document.querySelector(".today");
      if (thElements) {
        if (table) {
          table.scrollLeft = (thElements as HTMLElement)?.offsetLeft - 550;
        }
      }
    }, 500);
  }, []);
  useEffect(() => {
    dispatch(setTopTitle(t("common.crm.employeeAttendance.title")));
  }, [dispatch, t]);
  return (
    <div>
      <div>
        <MainHeaderCard
          onRefresh={refetch}
          filter={{
            isFilter: false,
            customFilter: (
              <div className="flex gap-6">
                <div className="max-w-[150px] w-[150px]">
                  <MonthDateFilter />
                </div>
              </div>
            ),
          }}
        />
      </div>
      <MainCard>
        <Table
          bordered
          columns={tableColumnLabels}
          loading={isLoading || isFetching}
          dataSource={result}
          scroll={{ y: "calc(100vh - 240px)", x: "max-content" }}
          pagination={false}
        />
      </MainCard>
    </div>
  );
};

export default EmployeeAttendance;
