import { createRoot } from "react-dom/client";
import App from "@/App";
import "@/assets/styles/index.css";
import StoreProvider from "./StoreProvider";
import "@/config/i18n"
createRoot(document.getElementById("root")!).render(
  <StoreProvider>
    <App />
  </StoreProvider>
);
