import { encashmentStatus, productstatus } from "@/shared/customVariantStatus";
import { Tag } from "antd";
import dayjs from "dayjs";
import { t } from "i18next";

export function numberSpacing(item: number) {
  return item
    ? item.toString().includes(".")
      ? item
          .toFixed(2)
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, " ")
      : item.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")
    : 0;
}
export function customPhoneNumber(number: string) {
  if (!number) return "";
  const digits = number.replace(/\D/g, "");
  return digits.replace(
    /^(\d{3})(\d{2})(\d{3})(\d{2})(\d{2}).*$/,
    "+$1 $2 $3 $4 $5"
  );
}
export function customDate(date: string | undefined) {
  const format = "DD.MM.YYYY HH:mm";
  return date ? dayjs(date).format(format):"-";
}
export const customState = (stateId: number) => {
  return (
    <Tag color={stateId === 1 ? "green" : "red"}>
      {stateId === 1 ? "Faol" : "Passiv"}
    </Tag>
  );
};
export const customProductStatus = (statusId: number) => {
  const finded = productstatus.find((item) => item.id === statusId);
  return <Tag color={finded?.color}>{t(finded?.name ?? "")}</Tag>;
};
export const customEncashmentStatus = (statusId: number) => {
  const finded = encashmentStatus.find((item) => item.id === statusId);
  return <Tag color={finded?.color}>{t(finded?.name ?? "")}</Tag>;
};
