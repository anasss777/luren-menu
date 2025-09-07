"use client";

import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";
import { svgDarkMode, svgLightMode } from "../svgPaths";

const ThemeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);
  if (!mounted)
    return <div className={`text-transparent h-[17px] w-[17px]`}>.</div>;

  if (resolvedTheme === "dark") {
    return (
      <div
        className="cursor-pointer p-[6px] w-fit h-fit rounded-full flex justify-center bg-primary hover:shadow-Card hover:bg-primary/90
        border border-primary-50"
        onClick={() => setTheme("light")}
      >
        {svgLightMode}
      </div>
    );
  }

  if (resolvedTheme === "light") {
    return (
      <div
        className="cursor-pointer p-[6px] w-fit h-fit rounded-full flex justify-center bg-primary hover:shadow-Card hover:bg-primary/90
        border border-primary-50"
        onClick={() => setTheme("dark")}
      >
        {svgDarkMode}
      </div>
    );
  }
};

export default ThemeSwitcher;
