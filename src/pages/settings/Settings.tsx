import { AuthToken } from "@/interface/interface";
import MENU_PERMISSIONS_LIST from "@/shared/menyByRole";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Card } from "antd";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Sync from "@/assets/images/settings/sync.png";
import { useEffect, useState } from "react";
import SyncModal from "./parts/sync/SyncModal";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
const Settings = () => {
  const { t } = useTranslation();
  const [syncModal, setSyncModal] = useState(false);
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const linkTo = (route: any) => {
    if (route.items) {
      const filteredLink = route.items.filter((item: any) =>
        user?.user?.permissions.find((per) => per === item.code)
      );
      return route.linkData.path + "/" + filteredLink[0]?.linkData.path;
    } else {
      return route.linkData.path;
    }
  };
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setTopTitle(t("common.settings.title")));
  }, [dispatch, t]);
  return (
    <div>
      <div className="grid max-[570px]:grid-cols-1 max-[1280px]:grid-cols-2 max-[1580px]:grid-cols-3 grid-cols-4 gap-3 w-full">
        {user?.user.permissions.includes("ADJUST_BALANCE") && (
          <Card
            hoverable
            className="!p-5 h-full"
            onClick={() => setSyncModal(true)}
          >
            <div className="flex items-start text-color-base gap-4">
              {/* {item.iconName} */}
              <img src={Sync} width={50} />
              <div className="flex flex-col gap-2">
                <span className="text-2xl text-color-base text-wrap">
                  {t("Sinxronlash")}
                </span>
                <span className="text-sm text-[#6f6c6c]">
                  Tizimdagi ma'lumotlarni server bilan qo'lda sinxronlashtirish.
                </span>
              </div>
            </div>
          </Card>
        )}
        {MENU_PERMISSIONS_LIST.SETTINGS.filter(
          (item) =>
            user?.user.permissions.find(
              (permission) => permission === item.code
            ) || item.code === "FOR_TABS"
        ).map(
          (item, index) =>
            !linkTo(item).includes("undefined") && (
              <Link key={index} to={linkTo(item)} className="h-full">
                <Card hoverable className="!p-5 h-full">
                  <div className="flex items-start text-color-base gap-4">
                    {/* {item.iconName} */}
                    <img src={item.linkData.img} width={50} />
                    <div className="flex flex-col gap-2">
                      <span className="text-2xl text-color-base text-wrap">
                        {t(item.linkData.title ?? "")}
                      </span>
                      <span className="text-sm text-[#6f6c6c]">
                        {t(item.linkData.description ?? "")}
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            )
        )}
      </div>
      <SyncModal open={syncModal} setOpen={setSyncModal} />
    </div>
  );
};

export default Settings;
