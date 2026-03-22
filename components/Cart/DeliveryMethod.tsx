"use client";

import { useTranslations } from "next-intl";
import { svgDelivery, svgDeliveryMethod, svgStore, white } from "../svgPaths";
import { useEffect, useState } from "react";

type Props = {
  paymentOptions: string;
  handleSetDeliveryMethod: (value: string) => void;
};

const DeliveryMethod = ({ paymentOptions, handleSetDeliveryMethod }: Props) => {
  const t = useTranslations("profile");
  const [showDeliveryTooltip, setShowDeliveryTooltip] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState("");

  useEffect(() => {
    if (paymentOptions === "cash") {
      setDeliveryMethod("pickup");
      handleSetDeliveryMethod("pickup");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentOptions]);

  return (
    <div
      className={`vFlex py-2 px-4 w-full items-start rounded-xl border border-gray-200 dark:border-gray-500/50 bg-white
    dark:bg-white/5`}
    >
      <p className={`hFlex gap-2 justify-start text-third text-xl font-light`}>
        {svgDeliveryMethod}
        {t("deliveryMethod")}
      </p>

      <div className="hFlex w-fit gap-4 mx-auto mt-5">
        {/* Pick up */}
        <button
          onClick={() => {
            setDeliveryMethod("pickup");
            handleSetDeliveryMethod("pickup");
          }}
          className={`vFlex gap-1 text-xs lg:text-sm font-bold cursor-pointer ${
            deliveryMethod === "pickup"
              ? "text-primary/80 scale-110 transition-all duration-300 ease-linear"
              : "text-primary/50"
          }`}
        >
          <span
            className={`w-fit h-fit py-1 px-3.5 rounded-full shadow-sm text-white text-sm font-light ${
              deliveryMethod === "pickup" ? "bg-primary" : "bg-primary/40"
            }`}
          >
            <span className={`text-[10px]`}>Luren</span>
            {svgStore}
          </span>
          <p>{t("pickup")}</p>
        </button>

        {/* Delivery */}
        <button
          onClick={() => {
            if (paymentOptions === "cash") {
              setShowDeliveryTooltip((prev) => !prev);
            } else {
              setDeliveryMethod("delivery");
              handleSetDeliveryMethod("delivery");
            }
          }}
          className={`relative vFlex gap-1 text-xs lg:text-sm font-bold cursor-pointer group ${
            deliveryMethod === "delivery"
              ? "text-yellow-400/80 scale-110 transition-all duration-300 ease-linear"
              : "text-yellow-400/50"
          } ${
            paymentOptions === "cash" && "cursor-not-allowed text-yellow-400/20"
          }`}
        >
          <span
            className={`w-fit h-fit p-2 rounded-full shadow-sm ${
              paymentOptions === "cash" && "bg-yellow-400/20"
            } ${
              deliveryMethod === "delivery"
                ? "bg-yellow-400/80"
                : "bg-yellow-400/40"
            }`}
          >
            {svgDelivery(40, 40, white)}
          </span>
          <p>{t("delivery")}</p>

          {paymentOptions === "cash" && (
            <div
              className={`absolute inset-s-10 z-10 py-2 px-4 bg-white dark:bg-lightDark rounded-xl shadow-Card2 dark:shadow-Card2Dark
                  text-gray-400 text-sm font-extralight transition-all duration-300 ease-linear translate-y-1/2 border border-gray-200
                  dark:border-gray-700/50 opacity-0 group-hover:opacity-100 ${
                    showDeliveryTooltip ? "opacity-100" : "opacity-0"
                  }`}
            >
              {t("NoPayAtDoor")}
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default DeliveryMethod;
