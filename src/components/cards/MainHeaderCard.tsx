import { AuthToken } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { Button, Input } from "antd";
import { FC } from "react";
import { BiRefresh } from "react-icons/bi";
import { FaSearch } from "react-icons/fa";
import { FaFileExcel, FaFilter } from "react-icons/fa6";
import { MdAdd, MdDownload } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import MainCard from "./MainCard";
import DownloadButton from "../actions/DownloadButton";
interface MainHeaderCardProps {
  onRefresh?: () => void;
  filter?: {
    isFilter: boolean | true;
    customFilter?: React.ReactNode;
    onOpenFilter?: () => void;
  };
  customButtons?: React.ReactNode;
  downloadButtons?: {
    icon?: React.ReactNode;
    label: string;
    path: string;
    fileName: string;
    customParams?: any;
    permission: string;
  }[];
  add?: {
    excel?: string;
    isModal?: boolean;
    permission?: string;
    onOpenModal?: () => void;
  };
  searchFilter?: boolean;
}
const MainHeaderCard: FC<MainHeaderCardProps> = (props) => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const navigate = useNavigate();
  const {
    onRefresh,
    add,
    customButtons,
    downloadButtons,
    filter = {
      isFilter: true,
    },
    searchFilter = false,
  } = props;
  return (
    <div className="flex flex-nowrap gap-3 mb-4 items-stretch">
      <MainCard className="shadow-md rounded-lg p-2 w-full flex justify-between overflow-scroll scrollbar-hide items-center">
        <div className="flex gap-2">
          {filter.customFilter}
          {filter?.isFilter && (
            <div>
              <Button
                variant="outlined"
                onClick={filter?.onOpenFilter}
                icon={<FaFilter />}
              >
                Filter
              </Button>
            </div>
          )}
          {searchFilter && (
            <div className="w-48">
              <Input
                prefix={<FaSearch color="#979797" />}
                placeholder="Qidiruv"
              />
            </div>
          )}
        </div>
        <div>
          {user?.user.permissions.find((item) => item === add?.excel) && (
            <div>
              <Button
                variant="outlined"
                onClick={() => {
                  navigate("excel-import");
                }}
                icon={<FaFileExcel />}
              >
                Exceldan kirim
              </Button>
            </div>
          )}
          {customButtons && customButtons}
        </div>
      </MainCard>
      <MainCard className="shadow-md rounded-lg p-2 flex gap-2">
        <div>
          <Button
            className="!rounded-full"
            variant="link"
            type="text"
            onClick={onRefresh}
            icon={<BiRefresh fontSize={22} />}
          />
        </div>
        {downloadButtons &&
          downloadButtons.length > 0 &&
          downloadButtons?.map(
            (item, index) =>
              user?.user.permissions.find((per) => per === item.permission) && (
                <DownloadButton
                  key={index}
                  permission={item.permission}
                  path={item.path}
                  label={item.label}
                  fileName={item.fileName}
                  icon={item.icon ? item.icon : <MdDownload fontSize={22} />}
                />
              )
          )}
        {user?.user.permissions.find((item) => item === add?.permission) &&
          (add?.isModal ? (
            <div>
              <Button
                className="!rounded-full"
                variant="link"
                type="text"
                onClick={add.onOpenModal}
                icon={<MdAdd fontSize={22} />}
              />
            </div>
          ) : (
            <div>
              <Link to={"add"}>
                <Button
                  className="!rounded-full"
                  variant="link"
                  type="text"
                  icon={<MdAdd fontSize={22} />}
                />
              </Link>
            </div>
          ))}
        {/* <div>
          <Button
            className="!rounded-full"
            variant="link"
            type="text"
            icon={<MdSettings fontSize={19} />}
          />
        </div> */}
      </MainCard>
    </div>
  );
};

export default MainHeaderCard;
