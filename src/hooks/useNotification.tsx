import { NotifConfig } from "@/interface/interface";
import { useSnackbar, SnackbarKey } from "notistack"; // <-- SnackbarKey import qilindi
import { Fragment } from "react";
import { BsXLg } from "react-icons/bs";

const useNotification = () => {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();

  const action = (key: SnackbarKey) => ( // <-- key'ga tip qo'shildi
    <Fragment>
     
        <BsXLg
		 onClick={() => {
			closeSnackbar(key);
		  }}
		  className="cursor-pointer"
          style={{
            color: "white",
            fontWeight: "bold",
          }}
        />
    </Fragment>
  );

  const setConf = (conf: NotifConfig) => {
    if (conf?.msg) {
      let variant: "default" | "error" | "success" | "warning" | "info" = "info";
      if (conf.variant) {
        variant = conf.variant;
      }
      enqueueSnackbar(conf.msg, {
        variant: variant,
        autoHideDuration: conf?.duration ?? 2000,
        action: conf?.showClose ? undefined : action,
      });
    }
  };

  return setConf;
};

export default useNotification;
