import React from "react";
import { svgLoading } from "../svgPaths";

type Props = {
  style?: string;
};

const Loading = ({ style = "h-125" }: Props) => {
  return (
    <div className={`flex justify-center items-center ${style}`}>
      <span className={`slow-spin`}>{svgLoading}</span>
    </div>
  );
};

export default Loading;
