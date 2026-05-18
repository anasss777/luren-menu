"use client";

import {
  svgAddSmall,
  svgLoadingWhite,
  svgSubtractSmall,
} from "@/components/svgPaths";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Reorder } from "framer-motion";
import {
  convertToKebabCase,
  getCurrentDateTime,
  getOrderNumber,
} from "@/utils/common";
import { Meal, MealRank } from "@/types/meal";
import { useMenu } from "@/context/MenuContext";
import { searchMeals } from "@/utils/searchMeals";
import { useLocale } from "next-intl";
import { useTranslations } from "use-intl";
import Heading from "@/components/Common/Heading";
import { searchByCategory } from "@/utils/searchByCategory";
import { Button, Modal, toast } from "@heroui/react";
import PaymentMethod from "@/components/Cart/PaymentMethod";
import { InitiatePaymentRes } from "@/types/myFatoorahRes";
import { createOrder2, createOrderItem } from "@/utils/orders";
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/context/AuthContext";
import LoadingCard from "@/components/Common/LoadingCard";

type MealQty = {
  meal_id: number;
  meal_qty: number;
};

export default function AddOrderByAdminPage() {
  const t = useTranslations("admin");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { categories, meals, orderMeals, setOrderMeals, isMealsLoading } =
    useMenu();
  const { authedUser } = useAuthContext();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [paymentOptions, setPaymentOptions] = useState("");
  const [initiatePaymentRes, setInitiatePaymentRes] =
    useState<InitiatePaymentRes>();
  const [cardTypeId, setCardTypeId] = useState(-1);
  const [mealsQty, setMealsQty] = useState<MealQty[]>([]);
  const [tableNumber, setTableNumber] = useState<number>(0);
  const totalAmount = Number(
    orderMeals
      .reduce(
        (total, item) =>
          total +
          Number(item.price) *
            Number(mealsQty.find((mq) => mq.meal_id === item.id)?.meal_qty),
        0,
      )
      .toFixed(3),
  );
  const totalDiscount = orderMeals.reduce(
    (total, item) => Number(total) + Number(item.discount || 0),
    0,
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const categorizedProducts = useMemo(() => {
    return categories
      .map((category) => {
        const mealsByCategory = searchByCategory(
          category.name_en,
          meals.filter((p) => p.availability.includes("restaurant")),
        );

        const searchedMeals = searchMeals(query, mealsByCategory);

        if (searchedMeals.length > 0) {
          return {
            sort_order: category.sort_order,
            meals: searchedMeals,
            link: convertToKebabCase(category.name_en),
            categoryNameEn: category.name_en,
            categoryNameAr: category.name_ar,
          };
        }
        return null;
      })
      .filter((category) => category !== null) as MealRank[];
  }, [categories, meals, query]);

  const categorizedMeals = categorizedProducts.map((m) => m.meals);

  const addItem = async (meal: Meal) => {
    const existing = mealsQty.find((mq) => mq.meal_id === meal.id);

    const newQty = existing ? existing.meal_qty + 1 : 1;

    const updatedMealsQty = mealsQty.filter((mq) => mq.meal_id !== meal.id);

    setMealsQty([...updatedMealsQty, { meal_id: meal.id, meal_qty: newQty }]);

    // Add to orderMeals only if not already present
    if (!orderMeals.some((om) => om.id === meal.id)) {
      const newSelected = [...orderMeals, meal];
      setOrderMeals(newSelected);
    }
  };

  const removeItem = async (meal: Meal) => {
    const existing = mealsQty.find((mq) => mq.meal_id === meal.id);

    if (!existing) return;

    const newQty = existing.meal_qty - 1;

    const updatedMealsQty = mealsQty.filter((mq) => mq.meal_id !== meal.id);

    // If quantity still > 0, keep it
    if (newQty > 0) {
      setMealsQty([...updatedMealsQty, { meal_id: meal.id, meal_qty: newQty }]);
    } else {
      setMealsQty(updatedMealsQty);

      // Remove from orderMeals if quantity reaches 0
      const newSelected = orderMeals.filter((om) => om.id !== meal.id);
      setOrderMeals(newSelected);
    }
  };

  const handleReorder = async (items: Meal[]) => {
    setOrderMeals(items);
  };

  const handleSetPaymentOptions = (value: string) => {
    setPaymentOptions(value);
  };

  const handleSetInitiatePaymentRes = (value: InitiatePaymentRes) => {
    setInitiatePaymentRes(value);
  };

  const handleSetCardTypeId = (value: number) => {
    setCardTypeId(value);
  };

  const handleCreateOrder = async () => {
    setIsCreatingOrder(true);

    const orderNumber = getOrderNumber();

    // let redirectLink = "";
    // let paymentTokenValue = "";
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
        const newOrder = await createOrder2({
          order_number: orderNumber,
          note: "",
          payment_status: "paid",
          price: totalAmount,
          discount: totalDiscount,
          status: "received",
          customer_id: authedUser.id,
          customer_username: authedUser.username,
          payment_token: "",
          paymentURL: "",
          service_charges:
            paymentOptions === "card" && initiatePaymentRes
              ? initiatePaymentRes?.Data?.PaymentMethods[cardTypeId]
                  ?.ServiceCharge
              : 0,
          address: `Table #${tableNumber}`,
          delivery_method: "restaurant",
          payment_method:
            paymentMethod === "card"
              ? cardTypeId === 0
                ? "KNET"
                : "VISA/MASTER"
              : paymentMethod,
          customer_auth_id: authedUser.auth_id,
          created_at: getCurrentDateTime(),
          accepted_at: getCurrentDateTime(),
          shipped_at: getCurrentDateTime(),
          received_at: getCurrentDateTime(),
          canceled_at: getCurrentDateTime(),
        });

        // add order items
        for (const meal of orderMeals) {
          await createOrderItem(
            {
              order_id: newOrder?.id,
              meal_id: meal.id,
              price: Number(meal.price),
              discount: meal.discount,
              quantity: Number(
                mealsQty.find((mq) => mq.meal_id === meal.id)?.meal_qty,
              ),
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
        //   ?
        `https://luren-menu.vercel.app/${locale}/admin/orders/${orderNumber}/print`,
        // : redirectLink,
      );
    } catch (err: any) {
      console.error("Failed to create an order:", err);
      toast.danger(t("orderFailed"));
    }
  };

  return (
    <div
      className={`vFlex justify-start gap-5 h-screen px-2 min-[1025]:px-5 py-5 overflow-y-auto`}
    >
      <Heading title={t("addOrder")} />

      <div className={`min-[1025]:hFlex vFlex items-start! gap-4`}>
        <div
          ref={dropdownRef}
          className={`vFlex relative min-[1025]:w-125 w-full`}
        >
          {/* Search bar */}
          <div className={`vFlex items-start gap-1`}>
            <p className="text-xs font-light text-gray-400 vFlex">
              {categorizedMeals.reduce(
                (total, item) => Number(total + item.length),
                0,
              )}{" "}
              {t("meals")}
            </p>
            <div className={`min-[1025]:w-125 w-full`}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsOpen(true)}
                placeholder={t("searchMeals")}
                className={`bg-white border border-gray-200 rounded-xl py-2 px-3 focus:outline-third/50 text-black min-[1025]:w-125
                  w-full placeholder:text-gray-300`}
              />
            </div>
          </div>

          {isOpen && (
            <div
              className={`absolute top-16 vFlex justify-start h-125 overflow-y-scroll bg-gray-50 dark:bg-lightDark border rounded-md
              shadow-lg z-20`}
            >
              {isMealsLoading ? (
                <div className={`vFlex gap-2 p-2`}>
                  {Array.from({ length: 7 }).map((_, index) => (
                    <LoadingCard key={index} style={`w-full h-12`} />
                  ))}
                </div>
              ) : (
                categorizedProducts.map((mealCategory, index) => (
                  <div key={index} className={`vFlex items-start px-1`}>
                    <p className={`text-third font-bold w-full py-1`}>
                      {isArabic
                        ? mealCategory.categoryNameAr
                        : mealCategory.categoryNameEn}
                    </p>

                    <div className={`vFlex gap-1`}>
                      {mealCategory.meals.map((meal, i) => (
                        <button
                          key={i}
                          onClick={() => addItem(meal)}
                          className={`hFlex justify-between px-2 py-2 cursor-pointer touch-manipulation text-sm rounded-xl
                          ${orderMeals.includes(meal) ? "bg-gray-200 hover:opacity-70" : "hover:bg-third/10"}`}
                        >
                          <div className={`hFlex justify-start gap-2`}>
                            <Image
                              unoptimized
                              src={
                                meal?.photo ? meal?.photo : "/images/demo.png"
                              }
                              alt={isArabic ? meal.name_ar : meal?.name_en}
                              height={35}
                              width={35}
                              className={`object-scale-down h-8.75 w-8.75 rounded-md border border-gray-200`}
                            />

                            <div className={`vFlex text-xs items-start`}>
                              <p className={`text-third`}>
                                {meal?.categories
                                  ?.map((category) =>
                                    isArabic
                                      ? category.name_ar
                                      : category.name_en,
                                  )
                                  .join(", ")}
                              </p>

                              <p
                                className={`hFlex justify-start items-baseline gap-1 text-primary font-bold text-start`}
                              >
                                <span>
                                  {isArabic ? meal.name_ar : meal?.name_en}
                                </span>
                              </p>
                            </div>
                          </div>

                          {/* Price */}
                          <p
                            className={`hFlex items-baseline gap-px text-primary text-xs w-fit`}
                          >
                            <span className={`text-third font-bold`}>
                              {meal.price}
                            </span>
                            <span className={`text-[8px] text-gray-400`}>
                              {isArabic ? "د.ك" : "K.D"}
                            </span>
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Items selected */}
        {orderMeals.length === 0 ? (
          <div
            className={`vFlex min-[1025]:h-[80vh] h-[70vh] text-primary/80 font-bold bg-white/5 border border-gray-500/20 rounded-md
              min-[1025]:mt-6`}
          >
            {t("selectedOrdersHolder")}
          </div>
        ) : (
          <div className={`vFlex gap-1`}>
            <p className={`text-center text-gray-400 text-xs`}>
              {orderMeals.length} {t("meals")}
            </p>

            <div
              className={`vFlex justify-start min-[1025]:h-[80vh] h-[70vh] bg-white/5 border border-gray-500/20 rounded-md p-1 py-0.5
              ps-3 overflow-y-scroll`}
            >
              <Reorder.Group
                values={orderMeals}
                onReorder={handleReorder}
                style={{ width: "100%" }}
              >
                {orderMeals?.map((meal, index) => {
                  const currentMealsQty = mealsQty?.find(
                    (mq) => mq.meal_id === meal.id,
                  );

                  return (
                    <Reorder.Item value={meal} key={meal.id}>
                      <div
                        key={index}
                        className={`hFlex justify-between gap-2 my-1.5 px-2 rounded-xl border border-third/20 bg-third/10 shadow-Card2
                        backdrop-blur-sm cursor-move`}
                      >
                        <div className={`hFlex justify-start gap-2 py-2`}>
                          <Image
                            unoptimized
                            src={meal?.photo ? meal?.photo : "/images/demo.png"}
                            alt={isArabic ? meal.name_ar : meal?.name_en}
                            height={80}
                            width={80}
                            className={`object-scale-down rounded-md cursor-auto`}
                          />

                          <div className={`vFlex text-xs items-start gap-2`}>
                            <p className={`text-third`}>
                              {meal?.categories
                                ?.map((category) =>
                                  isArabic
                                    ? category.name_ar
                                    : category.name_en,
                                )
                                .join(", ")}
                            </p>

                            <p
                              className={`hFlex justify-start items-baseline gap-1 text-primary font-bold`}
                            >
                              <span>
                                {isArabic ? meal.name_ar : meal?.name_en}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className={`hFlex justify-between gap-1 w-fit`}>
                          {/* Price */}
                          <p
                            className={`hFlex items-baseline gap-px text-primary text-xs w-fit`}
                          >
                            <span className={`text-third font-bold`}>
                              {Number(currentMealsQty?.meal_qty) *
                                Number(meal.price)}
                            </span>
                            <span className={`text-[8px] text-gray-400`}>
                              {isArabic ? "د.ك" : "K.D"}
                            </span>
                          </p>

                          <div
                            className={`hFlex gap-2 rounded-3xl border border-third/50 bg-third/5 py-px px-0.5`}
                          >
                            <button
                              onClick={() => removeItem(meal)}
                              className={`bg-primary border-primary hover:bg-third hover:border-third w-fit h-fit p-1 rounded-full
                              gap-2 cursor-pointer transition-all duration-300 ease-linear touch-manipulation`}
                            >
                              <span>{svgSubtractSmall}</span>
                            </button>

                            <p className={`text-third font-bold`}>
                              {currentMealsQty?.meal_qty}
                            </p>

                            <button
                              onClick={() => addItem(meal)}
                              className={`bg-primary border-primary hover:bg-third hover:border-third w-fit h-fit p-1 rounded-full
                              gap-2 cursor-pointer transition-all duration-300 ease-linear touch-manipulation`}
                            >
                              <span>{svgAddSmall}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </Reorder.Item>
                  );
                })}
              </Reorder.Group>
            </div>

            <Modal>
              <Button className={`btn bg-primary`}>{t("checkOut")}</Button>

              <Modal.Backdrop>
                <Modal.Container>
                  <Modal.Dialog className="sm:max-w-120">
                    <Modal.CloseTrigger className="inset-e-4 start-auto" />
                    <Modal.Header>
                      <Modal.Heading
                        className={`text-primary font-bold text-lg`}
                      >
                        {t("checkOut")}
                      </Modal.Heading>
                    </Modal.Header>

                    <Modal.Body className={`vFlex justify-start gap-2`}>
                      <div className={`hFlex gap-1 justify-start`}>
                        <p className={`text-third font-bold`}>
                          {t("staffName")}
                        </p>
                        <p>{authedUser?.name}</p>
                      </div>
                      <div className={`hFlex gap-1 justify-start`}>
                        <p className={`text-third font-bold`}>
                          {t("tableNumber")}
                        </p>

                        <input
                          type="number"
                          onChange={(e) =>
                            setTableNumber(Number(e.target.value))
                          }
                          min={1}
                          className={`w-20 bg-white border border-gray-200 rounded-xl py-1 px-3 focus:outline-third/50 text-black`}
                        />
                      </div>

                      <PaymentMethod
                        handleSetPaymentOptions={handleSetPaymentOptions}
                        handleSetInitiatePaymentRes={
                          handleSetInitiatePaymentRes
                        }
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
                          typeof tableNumber !== "number" ||
                          tableNumber <= 0 ||
                          paymentOptions.length === 0 ||
                          (paymentOptions === "card" && cardTypeId === -1)
                        }
                        onClick={handleCreateOrder}
                        slot="close"
                        className={`btn hFlex w-full! gap-2 font-sans ${
                          isCreatingOrder ||
                          typeof tableNumber !== "number" ||
                          tableNumber <= 0 ||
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
          </div>
        )}
      </div>
    </div>
  );
}
