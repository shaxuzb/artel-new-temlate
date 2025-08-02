import { PriceListProductsData } from "@/interface/interface";
import { Button, Tooltip } from "antd";
import React, { FC, useEffect, useState } from "react";
import { MdPrint } from "react-icons/md";
interface PrintPriceButtonPops {
  refetch: () => void;
  setClear: React.Dispatch<React.SetStateAction<PriceListProductsData[]>>;
  disabled: boolean;
}
const PrintPriceButton: FC<PrintPriceButtonPops> = ({
  refetch,
  setClear,
  disabled,
}) => {
  const [templateContent, setTemplateContent] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/templates/template.html")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load template HTML");
        }
        return response.text();
      })
      .then((data) => {
        setTemplateContent(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const handlePrint = () => {
    if (templateContent) {
      setLoading(true);
      const iframe = document.createElement("iframe");
      iframe.style.position = "absolute";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "none";
      document.body.appendChild(iframe);

      const iframeDoc = iframe.contentWindow?.document;
      if (!iframeDoc) {
        console.error("Failed to access iframe document");
        iframe.remove();
        return;
      }
      iframeDoc.open();
      iframeDoc.write(templateContent);
      iframeDoc.close();
      iframe.contentWindow.onload = () => {
        setTimeout(() => {
          if (iframe.contentWindow) {
            iframe.contentWindow.print();
          } else {
            console.error("iframe.contentWindow is null");
          }
          iframe.remove();
          refetch();
          setClear([]);
          localStorage.removeItem("priceList");
          setLoading(false);
        }, 500);
      };
    } else {
      console.error("Template content is not available");
    }
  };
  return (
    <div>
      <Tooltip
        title={disabled ? "Chop etish uchun mahsulot tanlang" : null}
        placement="bottom"
        color="purple"
        styles={{ root: { pointerEvents: "none" } }}
      >
        <Button
          loading={loading}
          className="!rounded-full"
          variant="link"
          type="text"
          disabled={disabled}
          onClick={() => handlePrint()}
          icon={<MdPrint fontSize={20} />}
        />
      </Tooltip>
    </div>
  );
};

export default PrintPriceButton;
