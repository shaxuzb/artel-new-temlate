import { setMode } from "@/store/features/modeSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { FaMoon, FaSun } from "react-icons/fa";

const Settings = () => {
  const themeMode = useAppSelector((state) => state.mode);
  const dispatch = useAppDispatch();
  const handleChangeMode = (mode: string) => {
    dispatch(setMode(mode));
  };
  return (
    <div className="cursor-pointer">
      {themeMode === "dark" ? (
        <div onClick={() => handleChangeMode("light")}>
          <FaSun className="text-color-base" fontSize={18} />{" "}
        </div>
      ) : (
        <div onClick={() => handleChangeMode("dark")}>
          <FaMoon fontSize={18} />
        </div>
      )}
    </div>
  );
};

export default Settings;
