import { useEffect, useMemo } from "react";
import {
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import MENU_PERMISSIONS_LIST from "@/shared/menyByRole";
import { AuthToken } from "@/interface/interface";
import { logout } from "@/store/features/authSlice";
import { setWarehouse } from "@/store/features/warehousesSlice";

const AuthLayout: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user) as AuthToken | null;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const getRolePath = useMemo((): string | undefined => {
    if (
      !(
        user?.user &&
        user?.user.permissions &&
        user?.user.permissions.length > 0
      )
    ) {
      dispatch(logout());
      dispatch(setWarehouse(null));
    } else {
      const filterItem = MENU_PERMISSIONS_LIST.TOP.filter((item) => {
        if (item.dropdown && item.items) {
          return item.items.some(
            (subItem) =>
              subItem.code && user.user?.permissions.includes(subItem.code)
          );
        }
        return user.user?.permissions.includes(item.code);
      });

      if (filterItem.length > 0) {
        if (filterItem[0]?.items?.length) {
          return `/${filterItem[0].linkData?.path}/${filterItem[0].items[0]?.linkData?.path}`;
        }
        return `/${filterItem[0]?.linkData?.path}`;
      }

      return "/main/dashboard";
    }
  }, [user, user?.user]);

  useEffect(() => {
    if (
      user?.user &&
      user?.user.permissions &&
      user?.user.permissions.length > 0
    ) {
      if (user.user.role) {
        if (searchParams.has("fromPath")) {
          navigate(searchParams.get("fromPath") as string, { replace: true });
        } else {
          if (user.user.roleId) {
            if (location.pathname.includes("main")) {
              navigate(location.pathname + location.search, { replace: true });
            } else {
              navigate(getRolePath || "/main/dashboard", { replace: true });
            }
          }
        }
      } else {
        navigate("/main/default", { replace: true });
      }
    } else {
      dispatch(logout());
      navigate("/login", { replace: true });
      dispatch(setWarehouse(null));
    }
  }, [user, navigate, searchParams, getRolePath, location.pathname]);

  return <Outlet />;
};

export default AuthLayout;
