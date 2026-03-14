import React from "react";

type Props = {
  style?: string;
};

const LoadingCard = ({ style }: Props) => {
  return <div className={`${style} shadow-md loadingCard`}></div>;
};

export default LoadingCard;
