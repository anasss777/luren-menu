"use client";

import { useAuthContext } from "@/context/AuthContext";
import { updateUserByUsername } from "@/utils/profile";
import { useEffect, useState } from "react";
import { svgAddress, svgEditGray, svgLoadingWhiteSmall } from "../svgPaths";
import { useTranslations } from "next-intl";
import { Input } from "@heroui/react";

type Props = {
  handleSetAddress: (value: string) => void;
};

const CheckOutAddress = ({ handleSetAddress }: Props) => {
  const t = useTranslations("profile");
  const [isEditAddress, setIsEditAddress] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const [address, setAddress] = useState("");
  const { authedUser, refreshUser } = useAuthContext();

  const handleSaveAddress = async () => {
    setIsSavingAddress(true);

    if (authedUser) {
      try {
        await updateUserByUsername(authedUser?.username, { address }).then(
          async () => {
            await refreshUser();
            setIsEditAddress(false);
          },
        );
      } catch (error) {
        console.error("Failed to update user:", error);
      }
    }

    setIsSavingAddress(false);
  };

  useEffect(() => {
    setAddress(authedUser?.address || "");
    handleSetAddress(authedUser?.address || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authedUser?.address]);

  return (
    <div
      className={`vFlex py-2 px-4 gap-2 w-full items-start rounded-xl border border-gray-200 dark:border-gray-500/50 bg-white
    dark:bg-white/5`}
    >
      <div className={`hFlex justify-between`}>
        <p
          className={`hFlex gap-2 justify-start text-third text-xl font-light`}
        >
          {svgAddress}
          {t("address")}
        </p>

        <button
          onClick={() => setIsEditAddress(true)}
          className={`btn p-1 bg-gray-400/20 border border-gray-300 ${
            isEditAddress && "hidden"
          }`}
        >
          {svgEditGray}
        </button>
      </div>

      {isEditAddress ? (
        <div className={`vFlex`}>
          <Input
            type="text"
            name="address"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              handleSetAddress(e.target.value);
            }}
            className="rounded-xl border border-gray-200 dark:border-gray-500/50 w-full text-xs"
            required
          />

          {/* Save and cancel buttons */}
          <div className={`hFlex justify-end gap-2 pt-3`}>
            <button
              disabled={isSavingAddress}
              onClick={() => {
                setIsEditAddress(false);
              }}
              className={`btn text-xs px-2 ${
                isSavingAddress
                  ? "bg-yellow-500/50 border-yellow-500/50 text-opacity-50 hover:rounded-3xl cursor-not-allowed"
                  : "bg-yellow-500 border-yellow-500"
              }`}
            >
              {t("saveAddressOnce")}
            </button>

            <button
              disabled={isSavingAddress}
              onClick={handleSaveAddress}
              className={`btn text-xs hFlex w-fit gap-2 px-2 ${
                isSavingAddress
                  ? "bg-green-700/50 border-green-700/50 text-opacity-50 hover:rounded-3xl cursor-not-allowed"
                  : "bg-green-700 border-green-700"
              }`}
            >
              {isSavingAddress && <span>{svgLoadingWhiteSmall}</span>}
              {t("changeAddress")}
            </button>

            <button
              disabled={isSavingAddress}
              onClick={() => {
                setIsEditAddress(false);
                setAddress(authedUser?.address || address);
                handleSetAddress(authedUser?.address || address);
              }}
              className={`btn text-xs px-2 ${
                isSavingAddress
                  ? "bg-gray-500/30 border-gray-500/30 text-opacity-50 hover:rounded-3xlcursor-not-allowed"
                  : "bg-gray-500/50 border-gray-500/50"
              }`}
            >
              {t("cancel")}
            </button>
          </div>
        </div>
      ) : (
        <p className={`text-gray-400`}>{address}</p>
      )}
    </div>
  );
};

export default CheckOutAddress;
