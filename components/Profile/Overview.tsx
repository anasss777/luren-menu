import { useTranslations } from "next-intl";
import Heading from "../Common/Heading";

const Overview = () => {
  const t = useTranslations("profile");

  return (
    <div className={`vFlex justify-start gap-10 h-full w-[95%] md:w-3/4`}>
      <Heading title={t("overview")} />
    </div>
  );
};

export default Overview;
