import color from "@/shared/colors";
import { ThemeConfig } from "antd";
import { hexToRgb } from "./hexToRgb";

const lightMode: ThemeConfig = {
  token: {
    fontSize: 16,
    fontSizeSM: 14,
    fontSizeLG: 18,
    fontFamily: '"Nunito Sans", sans-serif',
    colorPrimary: color.baseColor,
  },
  components: {
    Button: {
      algorithm: true,
      colorPrimary: color.baseColor,
      colorPrimaryBg: color.baseColor,
      colorPrimaryText: "#fff",
      colorPrimaryBgHover: `rgba(${hexToRgb(color.baseColor)}, 0.9)`,
      colorPrimaryActive: "",
    },
    Select: {
      colorBgContainer: "transparent",
    },
 
    Table: {
      cellPaddingBlock: 5,
      cellPaddingInline: 5,
      fontWeightStrong: 600,
      fontSize: 16,
    },
    Card: {
      padding: 0,
      bodyPadding: 0,
    },
    Segmented: {
      itemSelectedColor: "#fff",
      itemSelectedBg:color.baseColor,
      colorBgLayout: "transparent",
      
    },
  },
};

export default lightMode;
