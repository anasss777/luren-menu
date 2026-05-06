"use client";

import { useAuthContext } from "@/context/AuthContext";
import { useLocale, useTranslations } from "next-intl";
import Heading from "../Common/Heading";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { EditUser, EditUserError } from "@/types/user";
import {
  getUsersPhones,
  getUsersUsernames,
  updateUserByUsername,
} from "@/utils/profile";
import useSWR from "swr";
import PhoneConfirm from "../Common/PhoneConfirm";
import { svgLoadingWhite, svgPassword } from "../svgPaths";
import { pathnames } from "../pathnames";
import ChangePassword from "./ChangePassword";
import { Button, Modal } from "@heroui/react";

type Props = {
  setIsEditing: (value: React.SetStateAction<boolean>) => void;
};

const EditProfile = ({ setIsEditing }: Props) => {
  const t = useTranslations("profile");
  const { authedUser, refreshUser } = useAuthContext();
  const locale = useLocale();
  const isArabic = locale === "ar";
  const router = useRouter();
  const [OTPConfirmed, setOTPConfirmed] = useState(false);
  const [editDataForm, setEditDataForm] = useState<EditUser>({
    name: "",
    username: "",
    email: "",
    phone: null,
    address: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const [editDataError, setEditDataError] = useState<EditUserError>({
    name: "",
    username: "",
    email: "",
    phone: "",
    address: "",
  });

  const { data: usersPhones = [] } = useSWR(
    `http://luren-api.vercel.app/users/phones`,
    () => getUsersPhones(),
  );

  const { data: usersUsernames = [] } = useSWR(
    `http://luren-api.vercel.app/users/usernames`,
    () => getUsersUsernames(),
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "phone" && value.length > 8) {
      return;
    }

    setEditDataForm((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleOTPConfirmed = (value: boolean) => {
    setOTPConfirmed(value);

    value && refreshUser();
  };

  const handleSaveEdits = async (event: FormEvent) => {
    event.preventDefault();
    setEditDataError({
      name: "",
      username: "",
      email: "",
      phone: "",
      address: "",
    });

    let isValid = true;

    if (editDataForm.name.length < 1) {
      setEditDataError((prev) => {
        return { ...prev, name: t("nameError") };
      });
      isValid = false;
    }

    if (editDataForm.username.length < 1) {
      setEditDataError((prev) => {
        return { ...prev, username: t("usernameError") };
      });
      isValid = false;
    }

    if (
      !editDataForm.email.includes("@") ||
      !editDataForm.email.includes(".") ||
      editDataForm.email.length < 5
    ) {
      setEditDataError((prev) => {
        return { ...prev, email: t("emailError") };
      });
      isValid = false;
    }

    if ((editDataForm.phone ?? 0).toString().length < 8) {
      setEditDataError((prev) => {
        return { ...prev, phone: t("phoneNumberError") };
      });
      isValid = false;
    }

    if (editDataForm.address.length < 3) {
      setEditDataError((prev) => {
        return { ...prev, address: t("addressError") };
      });
      isValid = false;
    }

    if (isValid) {
      setIsLoading(true);
      await updateUserByUsername(authedUser?.username || "", {
        name: editDataForm.name.trim(),
        username: editDataForm.username.trim(),
        email: editDataForm.email,
        address: editDataForm.address,
      });
      router.push(`/${locale}/${editDataForm.username}/profile`);
      await refreshUser();

      setIsEditing(false);
    }
  };

  useEffect(() => {
    setEditDataForm({
      name: authedUser?.name || "",
      username: authedUser?.username || "",
      email: authedUser?.email || "",
      phone: authedUser?.phone ?? null,
      address: authedUser?.address || "",
    });
  }, [authedUser]);

  const isPhoneUsed =
    editDataForm.phone !== authedUser?.phone &&
    usersPhones.includes(editDataForm.phone?.toString() || "");

  const isUsernameUsed = usersUsernames.some(
    (c) =>
      c !== authedUser?.username &&
      c?.toLowerCase() === editDataForm?.username?.toLowerCase(),
  );

  const isUsernamePathname = pathnames.some(
    (p) => p === editDataForm?.username,
  );

  const isNameSame = editDataForm.name === authedUser?.name;
  const isUsernameSame = editDataForm.username === authedUser?.username;
  const isPhoneSame = editDataForm.phone === authedUser?.phone;
  const isAddressSame = editDataForm.address === authedUser?.address;

  const isInputSame =
    isNameSame && isUsernameSame && isPhoneSame && isAddressSame;

  const usernameInputRingColor =
    editDataForm.username.length === 0
      ? "ring-1 ring-red-500 text-red-500" // Empty username
      : !/^[a-zA-Z0-9_-]+$/.test(editDataForm.username)
        ? "ring-1 ring-red-500 text-red-500" // Invalid characters
        : isUsernameUsed || isUsernamePathname
          ? "ring-1 ring-orange-300 text-yellow-500" // Username already taken
          : editDataForm.username !== authedUser?.username
            ? "ring-1 ring-green-400 text-green-500" // Valid and different username
            : isUsernameSame
              ? "text-gray-500 border border-third/30 focus:border-third"
              : "";

  if (!authedUser) {
    router.push(`/${locale}/sign-in`);
    return;
  }

  return (
    <div className={`vFlex justify-start gap-10 h-full w-[95%] md:w-3/4`}>
      <Heading title={t("editProfile")} />

      <div
        className={`vFlex gap-y-2 w-fit p-3 md:p-4 rounded-2xl border border-third/20 dark:border-gray-500/30 bg-linear-to-tr
        dark:from-black/5 dark:via-white/5 dark:to-black/10 from-third/15 via-white/95 to-third/20 backdrop-blur-2xl`}
      >
        <div className={`hFlex gap-2 md:gap-4 justify-between`}>
          <div className={`vFlex items-start justify-start h-full gap-1`}>
            <p className={`text-primary text-xs font-bold`}>{t("name")}:</p>
            <input
              aria-label="name"
              name="name"
              type="text"
              placeholder={t("name")}
              value={editDataForm.name}
              onChange={handleInputChange}
              required
              className={`w-full md:w-80 rounded-xl outline-none border border-third/30 focus:border-third p-1 px-2 mx-auto ${
                isArabic && "placeholder:text-right"
              } ${isNameSame ? "text-gray-500" : " text-black"}`}
            />
            {editDataError.name && (
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {editDataError.name}
              </p>
            )}
          </div>

          <div className={`vFlex items-start justify-start h-full gap-1`}>
            <p className={`text-primary text-xs font-bold`}>{t("username")}:</p>
            <input
              aria-label="username"
              name="username"
              type="email"
              placeholder={t("username")}
              value={editDataForm.username}
              onChange={handleInputChange}
              required
              className={`w-full md:w-80 rounded-xl outline-none p-1 px-2 mx-auto ltr ${
                isArabic && "placeholder:text-right"
              } ${isUsernameSame ? "text-gray-500 border border-third/30 focus:border-third" : "text-green-500"}
              ${usernameInputRingColor}`}
            />
            {editDataError.username && (
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {editDataError.username}
              </p>
            )}
            {isUsernameUsed && (
              <p
                className={`text-orange-400 text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {t("usernameUsed")}
              </p>
            )}
          </div>
        </div>

        <div className={`hFlex gap-2 md:gap-4 justify-between`}>
          <div className={`vFlex items-start justify-start h-full gap-1`}>
            <p className={`text-primary text-xs font-bold`}>{t("email")}:</p>
            <input
              aria-label="email"
              name="email"
              type="email"
              placeholder={t("email")}
              value={editDataForm.email}
              onChange={handleInputChange}
              readOnly
              className={`w-full md:w-80 rounded-xl outline-none border border-third/30 cursor-not-allowed p-1 px-2 mx-auto ltr ${
                isArabic && "placeholder:text-right"
              } text-gray-400`}
            />
            {editDataError.email && (
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {editDataError.email}
              </p>
            )}
          </div>

          <div className={`vFlex items-start justify-start h-full gap-1`}>
            <p className={`text-primary text-xs font-bold`}>
              {t("phoneNumber")}:
            </p>
            <div className={`hFlex gap-1 md:w-80`}>
              <input
                aria-label="phone"
                name="phone"
                type="number"
                placeholder={t("phoneNumber")}
                value={editDataForm.phone || ""}
                onChange={handleInputChange}
                required
                className={`rounded-xl outline-none border border-third/30 focus:border-third p-1 px-2 w-full ltr ${
                  isArabic && "placeholder:text-right"
                } 
                ${isPhoneSame ? "text-gray-500" : " text-green-500"}
                ${isPhoneUsed && "text-yellow-500"}
                ${((editDataForm.phone && editDataForm.phone.toString().length !== 8) || !editDataForm.phone) && "text-black!"}
                `}
              />

              {(!authedUser.is_phone_verified ||
                (!isPhoneSame &&
                  !isPhoneUsed &&
                  editDataForm.phone &&
                  editDataForm.phone.toString().length === 8)) && (
                <PhoneConfirm
                  handleOTPConfirmed={handleOTPConfirmed}
                  phone={editDataForm.phone?.toString() || ""}
                />
              )}
            </div>
            {editDataError.phone && (
              <p
                className={`text-[#d33] text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {editDataError.phone}
              </p>
            )}
            {isPhoneUsed && (
              <p
                className={`text-orange-400 text-[10px] font-light w-full ${
                  isArabic ? "text-right" : "text-left"
                }`}
              >
                {t("phoneUsed")}
              </p>
            )}
          </div>
        </div>

        <div className={`vFlex items-start justify-start h-full gap-1`}>
          <p className={`text-primary text-xs font-bold`}>{t("address")}:</p>
          <input
            aria-label="address"
            name="address"
            type="text"
            placeholder={t("address")}
            value={editDataForm.address}
            onChange={handleInputChange}
            required
            className={`w-full rounded-xl outline-none border border-third/30 focus:border-third p-1 px-2 mx-auto ${
              isArabic && "placeholder:text-right"
            } ${isAddressSame ? "text-gray-500" : " text-black"}`}
          />
          {editDataError.address && (
            <p
              className={`text-[#d33] text-[10px] font-light w-full ${
                isArabic ? "text-right" : "text-left"
              }`}
            >
              {editDataError.address}
            </p>
          )}
        </div>
      </div>

      <div className={`hFlex gap-4`}>
        <button
          disabled={
            isInputSame ||
            isPhoneUsed ||
            isUsernameUsed ||
            isUsernamePathname ||
            editDataForm.username.length === 0 ||
            !/^[a-zA-Z0-9_-]+$/.test(editDataForm.username)
          }
          onClick={handleSaveEdits}
          className={`hFlex gap-2 btn border-green-500 ${
            isInputSame ||
            isPhoneUsed ||
            isUsernameUsed ||
            isUsernamePathname ||
            editDataForm.username.length === 0 ||
            !/^[a-zA-Z0-9_-]+$/.test(editDataForm.username)
              ? "bg-green-500/40 hover:bg-green-500/40 text-white/80 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          <span className={`${!isLoading && "hidden"}`}>{svgLoadingWhite}</span>
          {t("save")}
        </button>

        <button
          onClick={() => setIsEditing(false)}
          className={`btn bg-gray-500 hover:bg-gray-500/80 border-gray-500`}
        >
          {t("cancel")}
        </button>
      </div>

      <Modal>
        <Button className={`btn bg-primary`}>
          <span>{svgPassword}</span>
          {t("changePassword")}
        </Button>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog className={`sm:max-w-120`}>
              <Modal.CloseTrigger className="inset-e-4 start-auto" />
              <ChangePassword />
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  );
};

export default EditProfile;
