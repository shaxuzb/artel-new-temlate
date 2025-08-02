import { Button } from "antd";
import { useTranslation } from "react-i18next";
import { FaBackward } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <Button type="primary" onClick={() => navigate(-1)} icon={<FaBackward />}>
      {t("common.buttons.backPage")}
    </Button>
  );
};

export default BackButton;
