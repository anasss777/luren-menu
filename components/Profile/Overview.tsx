// import { useTranslations } from "next-intl";
// import Heading from "../Common/Heading";
import { useAuthContext } from "@/context/AuthContext";
import { useRouter } from "@/i18n/routing";

const Overview = () => {
  // const t = useTranslations("profile");
  const router = useRouter();
  const { authedUser } = useAuthContext();

  return router.push(`/${authedUser?.username}/profile`);
  // <div className={`vFlex justify-start gap-10 h-full w-[95%] md:w-3/4`}>
  //   <Heading title={t("overview")} />
  // </div>
};

export default Overview;
