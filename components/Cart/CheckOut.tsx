"use client";

import { Button, Modal, toast } from "@heroui/react";
import { useLocale, useTranslations } from "next-intl";
import CheckOutAddress from "./CheckOutAddress";
import PaymentMethod from "./PaymentMethod";
import { useState } from "react";
import { getCurrentDateTime, getOrderNumber } from "@/utils/common";
import { InitiatePaymentRes } from "@/types/myFatoorahRes";
import { executePayment } from "@/utils/myFatoorah";
import { useMenu } from "@/context/MenuContext";
import { useAuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { createOrder, createOrderItem } from "@/utils/orders";
import { svgLoadingWhite } from "../svgPaths";

const CheckOut = () => {
  const t = useTranslations("profile");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { userCart } = useMenu();
  const { authedUser } = useAuthContext();
  const [paymentOptions, setPaymentOptions] = useState("");
  const [initiatePaymentRes, setInitiatePaymentRes] =
    useState<InitiatePaymentRes>();
  const [cardTypeId, setCardTypeId] = useState(-1);
  const [address, setAddress] = useState("");
  const totalAmount = Number(
    userCart
      ?.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0,
      )
      .toFixed(3),
  );
  const totalDiscount = userCart?.reduce(
    (total, item) => Number(total) + Number(item.discount),
    0,
  );
  const [deliveryMethod, setDeliveryMethod] = useState("delivery");
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const router = useRouter();

  const handleSetPaymentOptions = (value: string) => {
    setPaymentOptions(value);
  };

  const handleSetInitiatePaymentRes = (value: InitiatePaymentRes) => {
    setInitiatePaymentRes(value);
  };

  const handleSetCardTypeId = (value: number) => {
    setCardTypeId(value);
  };

  const handleSetAddress = (value: string) => {
    setAddress(value);
  };

  // const handleSetDeliveryMethod = (value: string) => {
  //   setDeliveryMethod(value);
  // };

  const handleCreateOrder = async () => {
    setIsCreatingOrder(true);

    const orderNumber = getOrderNumber();

    let redirectLink = "";
    let paymentTokenValue = "";
    let paymentMethod = paymentOptions;

    try {
      // Card Payment initiation
      // if (
      //   paymentOptions === "card" &&
      //   address &&
      //   initiatePaymentRes?.IsSuccess &&
      //   cardTypeId !== -1
      // ) {
      //   const paymentRes = await executePayment({
      //     InvoiceValue: totalAmount,
      //     DisplayCurrencyIso: "KWD",
      //     PaymentMethodId:
      //       initiatePaymentRes?.Data?.PaymentMethods[cardTypeId]
      //         ?.PaymentMethodId,
      //     CustomerName: authedUser?.name || "Customer",
      //     CustomerEmail: authedUser?.email || "email@example.com",
      //     CustomerMobile: authedUser?.phone?.toString() || "00000000",
      //     CallBackUrl: `https://luren-menu.vercel.app/${locale}/orders/${orderNumber}`,
      //     ErrorUrl: `https://luren-menu.vercel.app/${locale}/orders/${orderNumber}`,
      //     Language: locale,
      //   });

      //   redirectLink = paymentRes?.Data?.PaymentURL || "";
      //   paymentTokenValue = paymentRes?.Data?.InvoiceId?.toString() || "";
      //   paymentMethod =
      //     initiatePaymentRes?.Data?.PaymentMethods[cardTypeId]
      //       ?.PaymentMethodEn || "card";
      // }

      // Create Order
      // if (redirectLink.length === 0 && paymentOptions !== "cash")
      //   throw new Error("Missing Payment URL from response");
      // if (paymentTokenValue.length === 0 && paymentOptions !== "cash")
      //   throw new Error("Missing payment ID from response");

      if (authedUser) {
        const newOrder = await createOrder({
          order_number: orderNumber,
          note: "",
          payment_status: "pending",
          price: totalAmount,
          discount: totalDiscount,
          status: "pending",
          customer_id: authedUser?.id,
          customer_username: authedUser?.username,
          payment_token: paymentTokenValue,
          paymentURL: redirectLink,
          service_charges:
            paymentOptions === "card" && initiatePaymentRes
              ? initiatePaymentRes?.Data?.PaymentMethods[cardTypeId]
                  ?.ServiceCharge
              : 0,
          address: address,
          delivery_method: deliveryMethod,
          payment_method: paymentMethod,
          customer_auth_id: authedUser?.auth_id,
          created_at: getCurrentDateTime(),
        });

        // add order items
        for (const meal of userCart) {
          await createOrderItem(
            {
              order_id: newOrder?.id,
              meal_id: meal.meal_id,
              price: meal.price as number,
              discount: meal.discount as number,
              quantity: meal.quantity,
              created_at: getCurrentDateTime(),
            },
            authedUser?.auth_id || "",
            authedUser?.id,
          );
        }
      }

      toast.success(t("orderCreated"));

      // redirect user
      router.push(
        // paymentOptions === "cash"
        // ?
        `https://luren-menu.vercel.app/${locale}/orders/${orderNumber}`,
        // : redirectLink,
      );
    } catch (err: any) {
      console.error("Failed to create an order:", err);
      toast.danger(toast.success(t("orderCreated")));
    }
  };

  return (
    <Modal>
      <Button className={`btn bg-primary`}>{t("checkOut")}</Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-120">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>{t("checkOut")}</Modal.Heading>
            </Modal.Header>

            <Modal.Body className={`vFlex justify-start gap-2`}>
              <CheckOutAddress handleSetAddress={handleSetAddress} />
              {/* <DeliveryMethod
                paymentOptions={paymentOptions}
                handleSetDeliveryMethod={handleSetDeliveryMethod}
              /> */}
              <PaymentMethod
                handleSetPaymentOptions={handleSetPaymentOptions}
                handleSetInitiatePaymentRes={handleSetInitiatePaymentRes}
                handleSetCardTypeId={handleSetCardTypeId}
              />

              <p className={`text-primary font-bold pb-1 pt-2`}>
                {t("totalPrice")}:{" "}
                {/* {totalDiscount > 0 && (
                  <span
                    className={`text-gray-400 line-through text-[10px] pe-px`}
                  >
                    {totalAmount}
                  </span>
                )}
                <span className={`text-third`}>
                  {totalAmount - totalDiscount}
                </span> */}
                <span className={`text-third`}>{totalAmount}</span>
                <span className={`text-[10px] text-gray-400 font-bold`}>
                  {isArabic ? "د.ك" : "K.D"}
                </span>
              </p>
            </Modal.Body>

            <Modal.Footer>
              <button
                disabled={
                  isCreatingOrder ||
                  address.length === 0 ||
                  deliveryMethod.length === 0 ||
                  paymentOptions.length === 0 ||
                  (paymentOptions === "card" && cardTypeId === -1)
                }
                onClick={handleCreateOrder}
                slot="close"
                className={`btn hFlex w-full! gap-2 font-sans ${
                  isCreatingOrder ||
                  address.length === 0 ||
                  deliveryMethod.length === 0 ||
                  paymentOptions.length === 0 ||
                  (paymentOptions === "card" && cardTypeId === -1)
                    ? "bg-teal-500/50 text-white/80 cursor-not-allowed"
                    : "bg-teal-500 hover:bg-teal-500/80 transition-all duration-300 ease-linear"
                }`}
              >
                {isCreatingOrder && <span>{svgLoadingWhite}</span>}
                {t("proceed")}
              </button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default CheckOut;
