"use client";

import {
  lightGray,
  svgLoading,
  svgLoadingWhite,
  svgReload,
  svgSearch,
  svgTick,
  third,
} from "@/components/svgPaths";
import { useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";
import { Switch } from "@heroui/react";
import Swal from "sweetalert2";
import { useTranslations } from "next-intl";
import { updateUserByUsername } from "@/utils/profile";
import { User } from "@/types/user";
import { searchUsers } from "@/utils/searchUsers";
import { useAuthContext } from "@/context/AuthContext";
import Heading from "@/components/Common/Heading";
import LoadingCard from "@/components/Common/LoadingCard";

const UsersPage = () => {
  const t = useTranslations("admin");
  const [searchTerm, setSearchTerm] = useState("");
  const { authedUser, allUsers, isAllUsersLoading, refreshAllUsers } =
    useAuthContext();

  const searchedUsers = useMemo(
    () =>
      searchUsers(searchTerm, allUsers).sort(
        (a, b) => Number(b.is_admin ?? 0) - Number(a.is_admin ?? 0), // Convert undefined to 0
      ),
    [allUsers, searchTerm],
  );

  const handleToggleAdmin = async (user: User) => {
    Swal.fire({
      title: `Are you sure you want to make ${user?.name || "-"} ${
        user?.is_admin ? "NOT" : ""
      } an admin?`,
      icon: "question",
      confirmButtonColor: third,
      confirmButtonText: "Yes",
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed && authedUser) {
        await updateUserByUsername(user.username, {
          is_admin: user?.is_admin === 0 ? 1 : 0,
        }).then(async () => {
          Swal.fire({
            title: `${user?.name || "-"} now is ${
              user?.is_admin ? "NOT" : ""
            } an admin`,
            icon: "success",
            confirmButtonColor: third,
            confirmButtonText: "OK",
          });

          await refreshAllUsers();
        });
      }
    });
  };

  const handleToggleChef = async (user: User) => {
    Swal.fire({
      title: `Are you sure you want to make ${user?.name || "-"} ${
        user?.is_chef ? "NOT" : ""
      } a chef?`,
      icon: "question",
      confirmButtonColor: third,
      confirmButtonText: "Yes",
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed && authedUser) {
        await updateUserByUsername(user.username, {
          is_chef: user?.is_chef === 0 ? 1 : 0,
        }).then(async () => {
          Swal.fire({
            title: `${user?.name || "-"} now is ${
              user?.is_chef ? "NOT" : ""
            } a chef`,
            icon: "success",
            confirmButtonColor: third,
            confirmButtonText: "OK",
          });

          await refreshAllUsers();
        });
      }
    });
  };

  // Infinite Scroll Logic
  const [visibleCount, setVisibleCount] = useState(50); // Initial number of products
  const { ref, inView } = useInView({
    triggerOnce: false, // Trigger multiple times
    rootMargin: "100px", // Load earlier before reaching the bottom
  });

  useEffect(() => {
    if (inView && visibleCount < searchedUsers.length) {
      setVisibleCount((prev) => prev + 50); // Load 50 more products each time
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, searchedUsers.length]);

  useEffect(() => {
    if (searchedUsers.length > 50) {
      setVisibleCount(50);
    } else {
      setVisibleCount(searchedUsers.length);
    }
  }, [searchTerm, searchedUsers.length]);

  if (isAllUsersLoading || !authedUser) {
    return (
      <div className="vFlex justify-start gap-5 pt-5 px-7 h-screen overflow-y-auto">
        <Heading title={t("users")} />

        {/* Search Bar */}
        <div className="vFlex">
          <div className="hFlex ps-10">
            <button
              onClick={() => refreshAllUsers()}
              className={`p-1 rounded-full bg-gray-200 border border-gray-300 hover:bg-gray-200/50 hover:border-gray-300/70
            transition-all duration-300 ease-linear cursor-pointer me-1 ${isAllUsersLoading && "animate-spin"}`}
            >
              {svgReload(17, 17, lightGray)}
            </button>

            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("searchProducts")}
              className={`pt-2.5 pb-2 px-5 rounded-3xl focus:outline-primary/50 min-[425px]:w-75 sm:w-1/2 lg:w-1/3 w-4/5 bg-white
            dark:bg-third/5 border dark:border-none`}
            />
            <button className="relative inset-e-10 bg-primary p-[9.5px] rounded-full">
              {svgSearch}
            </button>
          </div>
          <div className="vFlex mb-px text-xs text-gray-400">
            <p>
              {searchedUsers.length} {t("of")} {allUsers.length}
            </p>
          </div>
        </div>

        <div className="vFlex">
          <div className="vFlex justify-start text-sm border border-gray-400/30 rounded-md overflow-x-auto">
            <div className="hFlex text-primary/70 py-2 text-center font-bold text-base bg-third/20 pe-3">
              <p className="w-[20%]">{t("Name")}</p>
              <p className="w-[12%]">{t("Username")}</p>
              <p className="w-[20%]">{t("Email")}</p>
              <p className="w-[8%]">{t("Phone")}</p>
              <p className="w-[30%]">{t("Address")}</p>
              <p className="w-[5%]">{t("Admin")}</p>
              <p className="w-[5%]">{t("Chef")}</p>
            </div>

            <div
              className={`vFlex justify-start gap-1.5 p-1.5 h-fit max-h-[77vh] overflow-y-scroll`}
            >
              <LoadingCard style={`w-full h-6`} />
              <LoadingCard style={`w-full h-6`} />
              <LoadingCard style={`w-full h-6`} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="vFlex justify-start gap-5 pt-5 px-7 h-screen overflow-y-auto">
      <Heading title={t("users")} />

      {/* Search Bar */}
      <div className="vFlex">
        <div className="hFlex ps-10">
          <button
            onClick={() => refreshAllUsers()}
            className={`p-1 rounded-full bg-gray-200 border border-gray-300 hover:bg-gray-200/50 hover:border-gray-300/70
            transition-all duration-300 ease-linear cursor-pointer me-1 ${isAllUsersLoading && "animate-spin"}`}
          >
            {svgReload(17, 17, lightGray)}
          </button>

          <input
            type="text"
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("searchProducts")}
            className={`pt-2.5 pb-2 px-5 rounded-3xl focus:outline-primary/50 min-[425px]:w-75 sm:w-1/2 lg:w-1/3 w-4/5 bg-white
            dark:bg-third/5 border dark:border-none`}
          />
          <button className="relative inset-e-10 bg-primary p-[9.5px] rounded-full">
            {svgSearch}
          </button>
        </div>
        <div className="vFlex mb-px text-xs text-gray-400">
          <p>
            {searchedUsers.length} {t("of")} {allUsers.length}
          </p>
        </div>
      </div>

      <div className="vFlex">
        <div className="vFlex justify-start text-sm border border-gray-400/30 rounded-md overflow-x-auto">
          <div className="hFlex text-primary/70 py-2 text-center font-bold text-sm bg-third/20 pe-3">
            <p className="w-[20%]">{t("Name")}</p>
            <p className="w-[12%]">{t("Username")}</p>
            <p className="w-[20%]">{t("Email")}</p>
            <p className="w-[8%]">{t("Phone")}</p>
            <p className="w-[30%]">{t("Address")}</p>
            <p className="w-[5%]">{t("Admin")}</p>
            <p className="w-[5%]">{t("Chef")}</p>
          </div>

          <div
            className={`vFlex justify-start h-fit max-h-[77vh] overflow-y-scroll`}
          >
            {searchedUsers.slice(0, visibleCount).map((user, index) => (
              <div
                key={index}
                className={`py-1 vFlex hover:bg-white/5 ${
                  index % 2 === 0 ? "bg-gray-500/5" : "bg-black/5"
                }`}
              >
                {/* User info */}
                <div className="hFlex text-center text-xs">
                  <p className="text-gray-500 w-[20%]">{user.name || "-"}</p>
                  <p className="text-gray-500 w-[12%]">
                    {user.username || "-"}
                  </p>
                  <p className="text-gray-500 w-[20%]">{user.email}</p>
                  <p className="hFlex gap-2 text-gray-500 w-[8%]">
                    {user.is_phone_verified ? (
                      <span
                        className={`hFlex w-fit h-fit bg-green-400 p-0.75 rounded-full shadow-Card shadow-green-200/50`}
                      >
                        {svgTick}
                      </span>
                    ) : (
                      <span
                        className={`hFlex w-fit h-fit bg-gray-300 p-0.75 rounded-full`}
                      >
                        {svgTick}
                      </span>
                    )}
                    <span>{user.phone}</span>
                  </p>
                  <p className="text-gray-500 w-[30%]">{user.address}</p>

                  <div className="flex justify-center items-center w-[5%]">
                    <Switch
                      className="ltr"
                      isSelected={user.is_admin ? true : false}
                      onChange={() => handleToggleAdmin(user)}
                      isDisabled={user.phone?.toString() === "99113939"}
                    >
                      <Switch.Control
                        className={`${user.is_admin ? "bg-third" : "bg-gray-300"}`}
                      >
                        <Switch.Thumb />
                      </Switch.Control>
                    </Switch>
                  </div>
                  <div className="flex justify-center items-center w-[5%]">
                    <Switch
                      className="ltr"
                      isSelected={user.is_chef ? true : false}
                      onChange={() => handleToggleChef(user)}
                    >
                      <Switch.Control
                        className={`${user.is_chef ? "bg-third" : "bg-gray-300"}`}
                      >
                        <Switch.Thumb />
                      </Switch.Control>
                    </Switch>
                  </div>
                </div>
              </div>
            ))}

            {/* Infinite Scroll Trigger */}
            {visibleCount < searchedUsers.length && (
              <div ref={ref} className="flex justify-center py-4">
                <span>{svgLoadingWhite}</span>
              </div>
            )}
          </div>

          {searchedUsers.length === 0 && (
            <div className="flex justify-center items-center w-full h-40 text-gray-400 text-xl font-medium font-tajawal">
              No user found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
