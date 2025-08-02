import useAxios from "@/hooks/useAxios";
import { CurrencyData } from "@/interface/interface";
import { setExchangeRate } from "@/store/features/exchangeRateSlice";
import { useAppDispatch } from "@/store/hooks";
import { customDate } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { FaDollarSign } from "react-icons/fa";

const Currency = () => {
  const axiosPrivate = useAxios();
  const dispatch = useAppDispatch();
  const { data, isSuccess } = useQuery({
    queryKey: ["currencyexchangecurrentRate"],
    queryFn: async () => {
      const { data } = await axiosPrivate.get<CurrencyData>(
        "currencyexchangerate/getcurrentrate"
      );
      return data && data;
    },
  });
  useEffect(() => {
    if (isSuccess && data) {
      dispatch(setExchangeRate(data.exchangeRate));
    }
  }, [isSuccess, data]);
  return (
    <div className="relative h-[40px] bg-secondary flex  items-center px-1 gap-2 rounded-full">
      <div className="relative h-[32px] w-8 rounded-full flex justify-center items-center bg-white">
        <FaDollarSign />
      </div>
      <div className="relative">
        <span className="font-semibold pr-2 mb-1 inline-block text-color-base">
          {data?.exchangeRate} UZS
        </span>
        <span className="absolute text-[10px] left-0 -bottom-2 text-color-base">
          {customDate(data?.rateDate)}
        </span>
      </div>
    </div>
  );
};

export default Currency;
