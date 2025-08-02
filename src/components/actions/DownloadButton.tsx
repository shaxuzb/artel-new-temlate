import useDownload from "@/hooks/useDownload";
import { AuthToken } from "@/interface/interface";
import { useAppSelector } from "@/store/hooks";
import { Button, Tooltip } from "antd";
import { FC } from "react";
interface DownloadButton {
  permission: string;
  path: string;
  fileName: string;
  customParams?: any;
  label?: string;
  organization?: boolean;
  icon: React.ReactNode;
}
const DownloadButton: FC<DownloadButton> = ({
  permission,
  path,
  fileName,
  icon,
  customParams,
  label,
  organization,
}) => {
  const { donwloadExcel, loadingData } = useDownload();
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  return (
    user?.user.permissions.includes(permission) && (
      <Tooltip title={label}>
        <Button
          className="!rounded-full"
          variant="link"
          type="text"
          loading={loadingData}
          onClick={() =>
            donwloadExcel(path, fileName, customParams, organization)
          }
          icon={icon}
        />
      </Tooltip>
    )
  );
};

export default DownloadButton;
