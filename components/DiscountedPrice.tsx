import React from "react";

type Props = {
  price: number;
  discount: number;
};

const DiscountedPrice = ({ discount, price }: Props) => {
  return (
    <>
      {discount > 0 ? (
        <span className={`hFlex gap-1`}>
          <span className={`line-through text-gray-400`}>{price}</span>

          <span>{price - discount}</span>
        </span>
      ) : (
        price
      )}
    </>
  );
};

export default DiscountedPrice;
