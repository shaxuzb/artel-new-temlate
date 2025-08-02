import MainCard from "@/components/cards/MainCard";
import { setTopTitle } from "@/store/features/navbarTitleSlice";
import { useAppDispatch } from "@/store/hooks";
// import { AuthToken } from "@/interface/interface";
// import { useAppSelector } from "@/store/hooks";
import { Segmented } from "antd";
import { SegmentedLabeledOption } from "antd/es/segmented";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
const ClientView = () => {
  const { t } = useTranslation();
  //   const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const location = useLocation();
  const dispatch = useAppDispatch();
  const params = useParams();
  const navigate = useNavigate();
  const items: SegmentedLabeledOption[] = [
    {
      value: "info",
      label: (
        <Link to={"info"} className="!duration-[0.05s] px-4 !text-color-base">
          Ma'lumot
        </Link>
      ),
    },
    {
      value: "payment-history",
      label: (
        <Link
          to={"payment-history"}
          className="!duration-[0.05s] px-4 !text-color-base"
        >
          To'lov tarixi
        </Link>
      ),
    },
    {
      value: "payment",
      label: (
        <Link
          to={"payment"}
          className="!duration-[0.05s] px-4 !text-color-base"
        >
          To'lov
        </Link>
      ),
    },
  ];
  useEffect(() => {
    // Agar faqat /id/clientName bo'lsa (ya'ni, children yo'q bo'lsa)

    if (location.pathname.split("/").length === 6) {
      navigate("info", { replace: true });
    }
  }, [location, navigate]);
  useEffect(() => {
    dispatch(setTopTitle(params.clientName || ""));
  }, [dispatch, t]);
  return (
    <div>
      <MainCard className="w-full p-1">
        <Segmented
          options={items}
          value={location.pathname.split("/").pop()}
          onChange={(value) => {
            console.log(value); // string
          }}
        />
        {/* <Tabs
          activeKey={location.pathname.split("/").pop()}
          className="!mb-5"
          type="card"
          items={items}
        /> */}
      </MainCard>
      <Outlet />
    </div>
  );
};

export default ClientView;
