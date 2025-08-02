import useAxios from "@/hooks/useAxios";
import { SelectData } from "@/interface/interface";
import { setWarehouse } from "@/store/features/warehousesSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { Select } from "antd";
import React from "react";
import { useLocation, useSearchParams } from "react-router-dom";

const SelectOrganization: React.FC = () => {
  const warehouseId = useAppSelector((state) => state.warehouse);
  const disableOrganization = useAppSelector(
    (state) => state.disableOrganization
  );
  const dispatch = useAppDispatch();
  const location = useLocation();
  const axiosPrivate = useAxios();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, isFetching, isLoading } = useQuery({
    queryKey: ["organizationAllSelect"],
    queryFn: async () => {
      const response = await axiosPrivate.get<SelectData[]>(
        "manual/warehouseselectlist"
      );
      return response && response.data;
    },
  });
  return (
    <Select
      value={warehouseId}
      loading={isFetching || isLoading}
      onSelect={(event) => {
        let value = event;
        dispatch(setWarehouse(value));
        if (location.pathname.includes("main/report/reports")) {
          searchParams.delete("clientId");
          setSearchParams(searchParams, { replace: true });
        }
      }}
      placeholder={"Tashkilotni tanlang"}
      options={
        data
          ? [
              // { value: null, label: "Hammasi" },
              ...data.map((item: SelectData) => ({
                value: item.id,
                label: item.name,
              })),
            ]
          : []
      }
      variant="filled"
      disabled={disableOrganization}
      style={{
        backgroundColor: "transparent",
        height: "38px",
        width: "250px",
      }}
      className="!rounded-4xl"
    />
  );
};

export default SelectOrganization;
