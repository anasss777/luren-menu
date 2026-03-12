import React from "react";

type Props = {
  title: string;
};

const Heading = ({ title }: Props) => {
  return (
    <div
      className={`vFlex gap-2 text-xl lg:text-3xl xl:text-4xl font-noto-kufi-arabic font-extralight text-third w-fit mx-auto`}
    >
      <p>{title}</p>
    </div>
  );
};

export default Heading;
