import React from "react";
import { motion } from "framer-motion";
import {
  svgExternalLinkWhite,
  svgInProgress,
  svgNoImage,
  svgWhatsapp,
} from "../svgPaths";
import { useLocale, useTranslations } from "next-intl";
import CopyableText from "../Common/CopyableText";
import Link from "next/link";
import Image from "next/image";
import { FullOrder } from "@/types/orders";

type Props = {
  orders: FullOrder[];
};

const InProgressOrder = ({ orders }: Props) => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("ordersPage");
  const whatsappMessage = `Hello,
    I’m having trouble completing my order ${orders[0].order_number} because my payment failed. Could you please help me resolve this issue?
   Thank you!`;

  return (
    <div
      className={`vFlex gap-5 p-10 pb-14 px-2 md:px-7 lg:px-10 text-center min-h-screen z-40 absolute top-0 dark:bg-darkBg bg-gray-50`}
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className={`bg-blue-400 p-4 rounded-full`}
      >
        {svgInProgress}
      </motion.div>
      <h1
        className={`text-xl sm:text-3xl font-extralight font-noto-kufi-arabic`}
      >
        {t("incompletePayment")}
      </h1>
      <p className={`hFlex gap-1 font-light`}>{t("incompletePayment2")}</p>
      <div className={`hFlex flex-wrap gap-1 font-light`}>
        <p>{t("incompletePayment3")} </p>
        <Link href={orders[0]?.paymentURL} className={`hFlex gap-1`}>
          <p className={`text-[#0b57d0] underline`}>{t("paymentLink")}</p>
          <span className={`flex w-fit p-1 rounded-md bg-blue-400`}>
            {svgExternalLinkWhite}
          </span>
        </Link>
      </div>

      <p className={`hFlex gap-1 font-light`}>
        {t("orderNumber")}
        <span className={`text-gray-400 me-1`}>{orders[0]?.order_number}</span>
        <CopyableText text={orders[0]?.order_number} />
      </p>

      {/* Go to orders page button */}
      <Link
        href={`/${locale}/${orders[0].customer_username}/orders`}
        className={`btn hover:bg-opacity-80 dark:hover:bg-opacity-50 bg-primary border-primary shadow-Card2 dark:shadow-Card2Dark`}
      >
        {t("goToOrdersPage")}
      </Link>

      <p className={`hFlex gap-1 font-light`}>{t("incompletePayment4")}</p>

      {/* Contact numbers */}
      <div className={`vFlex gap-1`}>
        <p className={`hFlex gap-1 text-primary text-lg`}>{t("phones")}</p>

        <div className={`hFlex gap-1`}>
          <Link
            href={`https://api.whatsapp.com/send/?phone=+96555869971&text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-1.5 bg-green-500 text-white rounded-full shadow-md hover:bg-green-600 transition-all duration-300
            ease-linear`}
          >
            <span>{svgWhatsapp}</span>
          </Link>
          <a href="tel:55869971">55869971</a> <CopyableText text={"55869971"} />
        </div>

        <div className={`hFlex gap-1`}>
          <Link
            href={`https://api.whatsapp.com/send/?phone=+96596990869&text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-1.5 bg-green-500 text-white rounded-full shadow-md hover:bg-green-600 transition-all duration-300
            ease-linear`}
          >
            <span>{svgWhatsapp}</span>
          </Link>
          <a href="tel:96990869">96990869</a> <CopyableText text={"96990869"} />
        </div>
      </div>

      {/* Order Summary */}
      <div
        className={`vFlex justify-between items-start bg-white dark:bg-white/5 pt-2 w-full sm:w-[80%] lg:w-[70%] xl:w-[60%]
        rounded-xl border border-gray-200 dark:border-gray-500/50 text-start`}
      >
        <p className={`text-primary text-xl font-light ps-3`}>
          {t("orderSummary")}
        </p>

        <div className={`vFlex justify-start h-90 overflow-y-scroll`}>
          {orders.map((order, index) => (
            <div
              key={index}
              className={`vFlex sm:hFlex md:vFlex xl:hFlex xl:justify-between! gap-2 text-xs md:text-base border-b border-gray-200
              dark:border-gray-500/50 last:border-none p-3`}
            >
              {/* Photo and name */}
              <div
                className={`hFlex sm:justify-between md:justify-center xl:justify-between gap-2 w-[95%] xl:w-fit xl:min-w-96`}
              >
                <div className={`w-14`}>
                  <Image
                    src={
                      order.photo && order.photo.startsWith("http")
                        ? order.photo
                        : "/images/demo"
                    }
                    alt={order.meal_name_en}
                    height={500}
                    width={500}
                    className={`object-cover h-12.5 w-12.5 rounded-lg`}
                  />
                </div>

                <p
                  className={`hFlex justify-start text-gray-400 text-start py-3`}
                >
                  {isArabic ? order.meal_name_ar : order.meal_name_en}
                </p>
              </div>

              {/* price */}
              <p className={`text-primary`}>
                <span className={`text-third`}>{order.meal_price}</span>
                <span className={`text-[10px] text-gray-400 font-bold`}>
                  {isArabic ? "د.ك" : "K.D"}
                </span>
              </p>
            </div>
          ))}
        </div>

        <p
          className={`hFlex justify-end items-baseline gap-px sticky bottom-0 bg-white p-4`}
        >
          <span className={`text-primary`}>{t("totalPrice")} </span>
          <span className={`text-third font-bold`}>
            {orders[0].order_price}
          </span>
          <span className={`text-[10px] text-gray-400 font-bold`}>
            {isArabic ? "د.ك" : "K.D"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default InProgressOrder;
