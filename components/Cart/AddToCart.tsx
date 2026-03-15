"use client";

import React, { useState } from "react";
import {
  svgAddSmall,
  svgLoadingWhiteSmall,
  svgSubtractSmall,
} from "../svgPaths";
import { createCart, updateCart } from "@/utils/cart";
import { getCurrentDateTime } from "@/utils/common";
import { useAuthContext } from "@/context/AuthContext";
import { useMenu } from "@/context/MenuContext";
import { Button, Modal } from "@heroui/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

type Props = {
  meal_id: number;
};

const AddToCart = ({ meal_id }: Props) => {
  const t = useTranslations("signUp");
  const { authedUser } = useAuthContext();
  const { cartItems, refreshUserCartItems } = useMenu();
  const [isAdding, setIsAdding] = useState(false);
  const [isDecrementing, setIsDecrementing] = useState(false);
  const [isIncrementing, setIsIncrementing] = useState(false);

  const currentItem = cartItems.find(
    (cartItem) => cartItem.meal_id === meal_id,
  );

  const handleAddToCart = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.stopPropagation();
    e.preventDefault();
    setIsAdding(true);

    if (authedUser) {
      await createCart({
        customer_id: authedUser?.id,
        customer_username: authedUser?.username,
        meal_id,
        quantity: 1,
        created_at: getCurrentDateTime(),
        auth_id: authedUser?.auth_id,
      });
      await refreshUserCartItems();
    }
    setIsAdding(false);
  };

  const updateQuantity = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    quantity: number,
  ) => {
    e.stopPropagation();
    e.preventDefault();
    quantity > 0 ? setIsIncrementing(true) : setIsDecrementing(true);

    if (authedUser && currentItem) {
      await updateCart(currentItem.id, {
        quantity: currentItem?.quantity + quantity,
        auth_id: authedUser?.auth_id,
      }).then(async () => {
        await refreshUserCartItems();
      });
    }
    quantity > 0 ? setIsIncrementing(false) : setIsDecrementing(false);
  };

  if (!authedUser) {
    return (
      <Modal key="blur">
        <Button
          onClick={(e) => e.stopPropagation()}
          className={`w-5.5 h-5.5 p-1 rounded-full gap-2 cursor-pointer transition-all duration-300 ease-linear touch-manipulation ${
            isAdding
              ? "bg-primary/30 cursor-not-allowed"
              : "bg-primary border-primary hover:bg-third hover:border-third"
          }`}
        >
          <span>{isAdding ? svgLoadingWhiteSmall : svgAddSmall}</span>
        </Button>

        <Modal.Backdrop variant="blur">
          <Modal.Container>
            <Modal.Dialog className="sm:max-w-90">
              <Modal.CloseTrigger />

              <Modal.Header>
                <Modal.Heading
                  className={`text-primary text-xl font-bold text-center mt-4`}
                >
                  {t("signInRequired")}
                </Modal.Heading>
              </Modal.Header>

              <Modal.Body className={`mt-5 mb-2 overflow-hidden mx-auto`}>
                <p>{t("pleaseSignIn")}</p>
              </Modal.Body>

              <Modal.Footer className={`mx-auto`}>
                <Link
                  onClick={(e) => e.stopPropagation()}
                  href={`/sign-in`}
                  className={`btn bg-third`}
                >
                  {t("signIn")}
                </Link>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    );
  }

  if (!cartItems || meal_id === -1) {
    return <span></span>;
  }

  return (
    <div>
      {currentItem ? (
        <div
          className={`hFlex gap-2 rounded-3xl border border-third/50 bg-third/5 py-px px-0.5`}
        >
          <button
            disabled={isDecrementing || currentItem?.quantity <= 1}
            onClick={(e) => updateQuantity(e, -1)}
            className={`w-fit h-fit p-1 rounded-full gap-2 cursor-pointer transition-all duration-300 ease-linear touch-manipulation ${
              isDecrementing || currentItem?.quantity <= 1
                ? "bg-primary/30 cursor-not-allowed"
                : "bg-primary border-primary hover:bg-third hover:border-third"
            }`}
          >
            {isDecrementing ? svgLoadingWhiteSmall : svgSubtractSmall}
          </button>

          <p className={`text-third font-bold`}>{currentItem?.quantity}</p>

          <button
            disabled={isIncrementing}
            onClick={(e) => updateQuantity(e, 1)}
            className={`w-fit h-fit p-1 rounded-full gap-2 cursor-pointer transition-all duration-300 ease-linear touch-manipulation ${
              isIncrementing
                ? "bg-primary/30 cursor-not-allowed"
                : "bg-primary border-primary hover:bg-third hover:border-third"
            }`}
          >
            {isIncrementing ? svgLoadingWhiteSmall : svgAddSmall}
          </button>
        </div>
      ) : (
        <button
          onClick={(e) => handleAddToCart(e)}
          className={`w-fit h-fit p-1 rounded-full gap-2 cursor-pointer transition-all duration-300 ease-linear touch-manipulation ${
            isAdding
              ? "bg-primary/30 cursor-not-allowed"
              : "bg-primary border-primary hover:bg-third hover:border-third"
          }`}
        >
          <span>{isAdding ? svgLoadingWhiteSmall : svgAddSmall}</span>
        </button>
      )}
    </div>
  );
};

export default AddToCart;
