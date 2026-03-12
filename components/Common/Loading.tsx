import React from "react";
import { svgLoading } from "../svgPaths";

const Loading = () => {
  return (
    <div className={`flex justify-center items-center h-125`}>
      <span className={`slow-spin`}>{svgLoading}</span>
    </div>
  );
};

export default Loading;
