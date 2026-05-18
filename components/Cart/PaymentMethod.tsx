"use client";

import { useState } from "react";
import { svgCash, svgCreditCard, svgPayment } from "../svgPaths";
import { useTranslations } from "next-intl";
import { useMenu } from "@/context/MenuContext";
import { InitiatePaymentRes } from "@/types/myFatoorahRes";
import { initiatePayment } from "@/utils/myFatoorah";
import CreditCardForm from "./CreditCardForm";
import Image from "next/image";

type Props = {
  handleSetPaymentOptions: (value: string) => void;
  handleSetInitiatePaymentRes: (value: InitiatePaymentRes) => void;
  handleSetCardTypeId: (value: number) => void;
};

const PaymentMethod = ({
  handleSetPaymentOptions,
  handleSetInitiatePaymentRes,
  handleSetCardTypeId,
}: Props) => {
  const t = useTranslations("profile");
  const [paymentOptions, setPaymentOptions] = useState("");
  const [initiatePaymentRes, setInitiatePaymentRes] =
    useState<InitiatePaymentRes>();
  const { userCart } = useMenu();

  const getCardTypeId = (value: number) => {
    handleSetCardTypeId(value);
  };

  const handlePickedCard = async () => {
    setPaymentOptions("card");
    handleSetPaymentOptions("card");
    const result = await initiatePayment(
      userCart.reduce(
        (total, item) => total + parseFloat(item.price.toString()),
        0,
      ),
      "KWD",
    );
    setInitiatePaymentRes(result);
    handleSetInitiatePaymentRes(result);
  };

  return (
    <div
      className={`vFlex py-2 px-4 w-full items-start rounded-xl border border-gray-200 dark:border-gray-500/50 bg-white
            dark:bg-white/5`}
    >
      <p className={`hFlex gap-2 justify-start text-third text-xl font-light`}>
        {svgPayment}
        {t("paymentOptions")}
      </p>

      <div className="hFlex items-start w-fit gap-4 mx-auto mt-5">
        {/* Cash */}
        <button
          onClick={() => {
            setPaymentOptions("cash");
            handleSetPaymentOptions("cash");
          }}
          className={`vFlex gap-1 text-xs lg:text-sm font-bold cursor-pointer ${
            paymentOptions === "cash"
              ? "text-green-500/80 scale-[1.15] transition-all duration-300 ease-linear"
              : "text-green-500/20"
          }`}
        >
          <span
            className={`w-fit h-fit p-2 rounded-2xl shadow-sm ${
              paymentOptions === "cash" ? "bg-green-700/80" : "bg-green-700/20"
            }`}
          >
            {svgCash}
          </span>
          <p>{t("cash")}</p>
        </button>

        {/* Credit Card */}
        {/* <button
          onClick={handlePickedCard}
          className={`vFlex gap-1 text-xs lg:text-sm font-bold cursor-pointer ${
            paymentOptions === "card"
              ? "text-blue-500/80 scale-[1.15] transition-all duration-300 ease-linear"
              : "text-blue-500/20"
          }`}
        >
          <span
            className={`w-fit h-fit p-2 rounded-2xl shadow-sm ${
              paymentOptions === "card" ? "bg-blue-700/80" : "bg-blue-700/20"
            }`}
          >
            {svgCreditCard}
          </span>
          <p>{t("creditCard")}</p>
        </button> */}

        {/* Knet */}
        <button
          onClick={() => {
            setPaymentOptions("KNET");
            handleSetPaymentOptions("KNET");
          }}
          className={`vFlex gap-1 text-xs lg:text-sm font-bold cursor-pointer ${
            paymentOptions === "KNET"
              ? "text-blue-500/80 scale-[1.15] transition-all duration-300 ease-linear"
              : "text-blue-500/20"
          }`}
        >
          <Image
            unoptimized
            src={"/images/kn.webp"}
            alt={"Knet Logo"}
            height={500}
            width={500}
            className={`h-14 bg-gray-100 shadow-sm w-14 object-scale-down rounded-lg`}
          />
          <p>{t("knet")}</p>
        </button>

        <button
          onClick={() => {
            setPaymentOptions("VISA/MASTER");
            handleSetPaymentOptions("VISA/MASTER");
          }}
          className={`vFlex gap-1 text-xs lg:text-sm font-bold cursor-pointer ${
            paymentOptions === "VISA/MASTER"
              ? "text-blue-500/80 scale-[1.15] transition-all duration-300 ease-linear"
              : "text-blue-500/20"
          }`}
        >
          <Image
            unoptimized
            src={"/images/vm.webp"}
            alt={"Visa/mastercard Logo"}
            height={500}
            width={500}
            className={`h-14 bg-gray-100 shadow-sm w-14 object-scale-down rounded-lg`}
          />
          <p>{t("vORm")}</p>
        </button>
      </div>

      {/* {paymentOptions === "card" && (
        <CreditCardForm
          initiatePaymentRes={initiatePaymentRes as InitiatePaymentRes}
          getCardTypeId={getCardTypeId}
        />
      )} */}
    </div>
  );
};

export default PaymentMethod;
