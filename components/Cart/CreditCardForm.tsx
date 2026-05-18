"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { svgLoading } from "../svgPaths";
import { InitiatePaymentRes } from "@/types/myFatoorahRes";

type Props = {
  initiatePaymentRes: InitiatePaymentRes;
  getCardTypeId: (value: number) => void;
};

const CreditCardForm = ({ initiatePaymentRes, getCardTypeId }: Props) => {
  const t = useTranslations("ProfilePage");
  const [showUnavailableMessage, setShowUnavailableMessage] = useState(false);
  const [knOrVM, setCardTypeId] = useState(-1);

  useEffect(() => {
    if (!initiatePaymentRes) {
      const timer = setTimeout(() => {
        setShowUnavailableMessage(true);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [initiatePaymentRes]);

  if (!initiatePaymentRes) {
    if (!showUnavailableMessage) {
      return (
        <div className={`flex justify-center items-center w-full py-4`}>
          {svgLoading}
        </div>
      );
    }

    return (
      <div>
        <p>{t("cardUnavailable")}</p>
      </div>
    );
  }

  return (
    <div className={`hFlex py-4 gap-4`}>
      <button
        onClick={() => {
          setCardTypeId(0);
          getCardTypeId(0);
        }}
        className={`vFlex gap-1 w-28 p-2 rounded-lg text-gray-400 border border-gray-600/10 dark:border-gray-500/20 transition-all
        duration-300 ease-linear cursor-pointer ${
          knOrVM === 0
            ? `bg-gray-600/30 text-white dark:bg-white/30 scale-105 border-gray-600/20 dark:border-gray-500/30`
            : `bg-gray-400/10 hover:bg-gray-600/20 hover:dark:bg-white/20 hover:text-white`
        }`}
      >
        <Image
          unoptimized
          src={initiatePaymentRes?.Data?.PaymentMethods[0]?.ImageUrl}
          alt={initiatePaymentRes?.Data?.PaymentMethods[0]?.PaymentMethodEn}
          height={500}
          width={500}
          className={`h-fit w-20 object-scale-down rounded-lg`}
        />
      </button>

      <button
        onClick={() => {
          setCardTypeId(1);
          getCardTypeId(1);
        }}
        className={`vFlex gap-1 w-28 p-2 rounded-lg text-gray-400 border border-gray-200 dark:border-gray-500/20 transition-all
        duration-300 ease-linear cursor-pointer ${
          knOrVM === 1
            ? `bg-gray-600/30 text-white dark:bg-white/30 scale-105 border-gray-600/20 dark:border-gray-500/30`
            : `bg-gray-400/10 hover:bg-gray-600/20 hover:dark:bg-white/20 hover:text-white`
        }`}
      >
        <Image
          unoptimized
          src={initiatePaymentRes?.Data?.PaymentMethods[1]?.ImageUrl}
          alt={initiatePaymentRes?.Data?.PaymentMethods[1]?.PaymentMethodEn}
          height={500}
          width={500}
          className={`h-fit w-20 object-scale-down rounded-lg`}
        />
      </button>
    </div>
  );
};

export default CreditCardForm;
