"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const Hero = () => {
  const t = useTranslations("home");
  const [offsetY, setOffsetY] = useState(0);

  // Handle scroll effect only within the hero section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY <= window.innerHeight) {
        setOffsetY(window.scrollY);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="relative w-full h-screen md:h-[90vh] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full flex flex-col md:flex-row justify-start items-start gap-5 md:gap-20">
        <Image
          src="/images/luren-burger.jpg"
          alt="Hero section image"
          height={1000}
          width={1000}
          style={{ transform: `translateY(${offsetY * 0.3}px)` }} // Parallax effect
          className="w-full md:min-w-[50%] md:w-1/2 h-full min-[450px]:h-3/4 md:h-full object-cover"
        />

        <div
          className="flex flex-col justify-center items-center gap-10 h-full md:w-1/2 w-full px-5 md:px-0 dark:bg-darkBg
        bg-gray-50 z-10"
        >
          <p className="text-3xl text-primary text-center">
            {t("tagline")}
            <span className="font-imperial-script text-third text-4xl">
              {" "}
              {t("fancyWord")}
            </span>
          </p>

          <button className="btn bg-third shadow-lg hover:px-6">
            {t("discoverNow")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
