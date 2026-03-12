"use client";

import { useTranslations } from "next-intl";
import Heading from "../Common/Heading";
import { useAuthContext } from "@/context/AuthContext";

const Cart = () => {
  const t = useTranslations("profile");
  const { authedUser } = useAuthContext();

  if (!authedUser?.is_admin) {
    return (
      <div className={`vFlex justify-start gap-10 h-full w-[95%] md:w-3/4`}>
        <Heading title={t("cart")} />
      </div>
    );
  }

  return (
    <div className={`vFlex justify-start gap-10 h-full w-[95%] md:w-3/4`}>
      <Heading title={t("cart")} />

      <p>Hi, {authedUser.name}!</p>
    </div>
  );
};

export default Cart;
