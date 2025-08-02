import { useState } from "react";
import useAxios from "./useAxios";
import { saveAs } from "file-saver";
import { useSearchParams } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import { AxiosError } from "axios";
import useNotification from "./useNotification";
const useDownload = () => {
  const [loadingData, setLoadingData] = useState(false);
  const [pdfReader, _setPdfReader] = useState("");
  const sendNotification = useNotification();
  const warehouseId = useAppSelector((state) => state.warehouse);
  const [searchParams] = useSearchParams();
  const axiosPrivate = useAxios();
  //   const donwloadPdf = async (queryPath: string, fileName: string) => {
  //     try {
  //       setLoadingData(true);
  //       const response = await axiosPrivate.post(
  //         queryPath,
  //         {},
  //         { responseType: "arraybuffer" }
  //       );

  //       setLoadingData(false);
  //       // saveAs(response?.data, fileName)
  //       const pdfBlob = new Blob([response.data], { type: "application/pdf" });
  //       const pdfUrl = URL.createObjectURL(pdfBlob);
  //       setPdfReader(pdfUrl);
  //     } catch (err) {
  //       console.log(err);
  //     }
  //   };
  const donwloadExcel = async (
    queryPath: string,
    fileName: string,
    searchParamsCustom?: any,
    organization: boolean = true
  ): Promise<void> => {
    try {
      setLoadingData(true);
      await axiosPrivate
        .post(
          queryPath,
          Object.fromEntries([
            ...searchParams.entries(), // searchParams ni massiv ko'rinishida olish
            ...Object.entries(searchParamsCustom ? searchParamsCustom : {}),
            ...(organization && !searchParams.get("warehouseId")
              ? [["warehouseId", warehouseId]]
              : []),
          ]),
          { responseType: "blob" }
        )

        .then((response) => {
          const blob = new Blob([response.data], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          });
          // Use FileSaver.js to trigger a download
          saveAs(blob, `${fileName}.xlsx`);
          setLoadingData(false);
        });

      // Create a Blob from the response data
    } catch (err: unknown) {
      setLoadingData(false);
      if (err instanceof AxiosError) {
        sendNotification({
          msg: err.response?.data?.detail || err.message,
          variant: "error",
        });
      } else if (err instanceof Error) {
        sendNotification({
          msg: err.message,
          variant: "error",
        });
      } else {
        sendNotification({
          msg: "Unknown error occurred",
          variant: "error",
        });
      }
    }
  };
  return {
    // donwloadPdf,
    donwloadExcel,
    loadingData,
    pdfReader,
  };
};

export default useDownload;
