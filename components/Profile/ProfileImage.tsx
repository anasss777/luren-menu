"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Button, Modal } from "@heroui/react";
import {
  svgAddImageGray,
  svgAddImageGraySmall,
  svgDeleteGraySmall,
  svgEditGray,
  svgLoadingWhite,
  //   svgProfileDesktop,
  svgProfileMobile,
} from "../svgPaths";
import Swal from "sweetalert2";
import { useTheme } from "next-themes";
import { deleteProfileImage, updateProfileImage } from "@/utils/profile";
import { useAuthContext } from "@/context/AuthContext";
import { compressImage } from "@/utils/common";

const ProfileImage = () => {
  const { authedUser, user, refreshUser, isUserLoading } = useAuthContext();
  const t = useTranslations("profile");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { resolvedTheme } = useTheme();

  const [selectedImage, setSelectedImage] = useState<File>();
  const [imageUrl, setImageUrl] = useState<string>(authedUser?.photo || "");
  const [isSaving, setIsSaving] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setImageUrl(URL.createObjectURL(file));
    }
  };

  const handleImageUpload = async (image: File | undefined, id: number) => {
    setIsSaving(true);

    try {
      let processedImage: File | undefined = image;

      if (image) {
        // 👉 compress in the browser with your canvas helper
        processedImage = await compressImage(image); // returns a File or Blob
      }

      // only hit the server if we have something new to upload
      if (processedImage) {
        await updateProfileImage(
          id,
          authedUser?.name as string,
          processedImage,
          authedUser?.photo,
          authedUser?.auth_id || "",
        );
        await refreshUser();
        setSelectedImage(undefined);
      }
    } catch (err) {
      console.error("Failed to update profile photo:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProfilePhoto = async (id: number) => {
    Swal.fire({
      text: t("finalDelete"),
      icon: "warning",
      background: resolvedTheme === "dark" ? "#171923" : "#f5f5f5",
      backdrop: true,
      allowOutsideClick: false,
      confirmButtonColor: "#d33",
      confirmButtonText: t("delete"),
      showCancelButton: true,
      cancelButtonColor: resolvedTheme === "dark" ? "#374151" : "#9ca3af",
      cancelButtonText: t("cancel"),
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteProfileImage(
            id,
            authedUser?.photo,
            authedUser?.auth_id || "",
          ).then(async () => {
            await refreshUser();
            setSelectedImage(undefined);
            setImageUrl("");
            setIsSaving(false);

            Swal.fire({
              text: t("imageDeleted"),
              icon: "success",
              showConfirmButton: false,
              background: resolvedTheme === "dark" ? "#171923" : "#f5f5f5",
              timer: 2000,
            });
          });
        } catch (error) {
          console.error("Failed to delete profile photo:", error);
        }
      }
    });
  };

  if (isUserLoading) {
    return (
      <div className="flex flex-col justify-center items-center gap-5 h-24 sm:h-40 md:h-32 w-full">
        <span className={`h-fit`}>{svgProfileMobile}</span>{" "}
      </div>
    );
  }

  if (!authedUser) {
    return (
      <div className="flex justify-center items-center h-24 sm:h-40 md:h-32 w-full">
        <span className={`h-fit`}>{svgProfileMobile}</span>
      </div>
    );
  }

  return (
    <div className={`w-20 h-20 pt-0`}>
      <Modal>
        <Modal.Trigger>
          <div>
            {authedUser?.photo && authedUser?.photo?.startsWith("https") ? (
              <div>
                <Image
                  src={authedUser?.photo}
                  alt={authedUser?.name}
                  height={512}
                  width={512}
                  className={`object-cover w-20 h-20 rounded-full border border-green-300/50 p-0.5 bg-green-300/20 shadow-Card
                  shadow-green-300/20`}
                />
              </div>
            ) : (
              <>
                <span className={`h-fit`}>{svgProfileMobile}</span>
              </>
            )}

            <span
              className={`relative -top-5 z-10 flex flex-row items-center h-fit w-fit p-0.5 md:p-1 rounded-full shadow-Card2
            cursor-pointer transition-all duration-300 ease-linear bg-[#f2f2f2] dark:bg-[#32343e] border border-black/10
            dark:border-white/10 hover:bg-[#e5e5e5] hover:dark:bg-[#484b54] ${
              user?.uid !== authedUser?.auth_id && "hidden"
            } ${isArabic ? "right-1" : "left-14"}`}
            >
              {authedUser?.photo && authedUser?.photo?.startsWith("https")
                ? svgEditGray
                : svgAddImageGraySmall}
            </span>
          </div>
        </Modal.Trigger>

        <Modal.Backdrop>
          <Modal.Container placement="center">
            <Modal.Dialog className="sm:max-w-90 vFlex gap-2">
              {(renderProps) => (
                <>
                  <Modal.CloseTrigger />

                  <Modal.Body className={`vFlex gap-2`}>
                    <div
                      className={`flex flex-col justify-center items-center gap-5 w-full h-full`}
                    >
                      <div className={`hFlex gap-3`}>
                        {/* Add photo */}
                        <button className="flex flex-col items-center justify-center cursor-default">
                          <label
                            htmlFor={`imageInput`}
                            className="cursor-pointer"
                          >
                            <span
                              className={`flex justify-center items-center gap-2  h-fit w-fit px-3 py-1 rounded-full transition-all duration-300
                                ease-linear bg-[#f2f2f2] dark:bg-[#32343e] border border-black/10 dark:border-white/10
                                hover:bg-[#e5e5e5] hover:dark:bg-[#484b54]`}
                            >
                              {svgAddImageGray}
                            </span>
                          </label>

                          <input
                            type="file"
                            id={`imageInput`}
                            accept="image/*"
                            className="absolute -top-10"
                            onChange={(e) => handleImageChange(e)}
                          />
                        </button>

                        {/* Delete photo */}
                        <button
                          onClick={() => {
                            deleteProfilePhoto(authedUser?.id).then(() =>
                              renderProps.close(),
                            );
                          }}
                          className={`flex justify-center items-center gap-2 h-fit w-fit px-3 py-1 rounded-full transition-all duration-300
                            ease-linear cursor-pointer bg-[#f2f2f2] dark:bg-[#32343e] border border-black/10 dark:border-white/10
                            hover:bg-[#e5e5e5] hover:dark:bg-[#484b54] ${
                              (!authedUser.photo ||
                                authedUser.photo?.length === 0 ||
                                !authedUser.photo?.startsWith(
                                  "https://firebasestorage.googleapis.com/",
                                )) &&
                              "hidden"
                            }`}
                        >
                          {svgDeleteGraySmall}
                        </button>
                      </div>

                      {imageUrl &&
                      (imageUrl?.startsWith("http") ||
                        imageUrl?.startsWith("blob")) ? (
                        <Image
                          src={imageUrl}
                          alt={authedUser.name}
                          width={512}
                          height={512}
                          priority={true}
                          className={`object-cover w-24 h-24 sm:w-40 sm:h-40 md:w-32 md:h-32 rounded-full border border-gray-200
                        dark:border-gray-500/20`}
                        />
                      ) : (
                        <>
                          <span className={`h-fit`}>{svgProfileMobile}</span>
                        </>
                      )}
                    </div>
                  </Modal.Body>

                  <Modal.Footer className={`hFlex`}>
                    <div className={`hFlex gap-2`}>
                      <Button
                        isDisabled={isSaving}
                        className={`hFlex gap-2 w-fit btn2 ${
                          isSaving
                            ? `cursor-not-allowed text-opacity-50 bg-green-500/50 border-green-500/50 hover:rounded-3xl transition-all
                            duration-300 ease-linear`
                            : "bg-green-500 border-green-500 hover:bg-green-500/50"
                        }`}
                        onPress={() => {
                          handleImageUpload(selectedImage, authedUser.id).then(
                            () => renderProps.close(),
                          );
                        }}
                      >
                        <span className={`${!isSaving && "hidden"}`}>
                          {svgLoadingWhite}
                        </span>
                        {isSaving ? t("saving") : t("save")}
                      </Button>

                      <Button
                        isDisabled={isSaving}
                        className={`btn2 dark:bg-gray-700 dark:border-gray-700 bg-gray-400 border-gray-400 hover:bg-gray-400/50
                        hover:dark:bg-gray-700/50`}
                        onPress={() => renderProps.close()}
                      >
                        {t("cancel")}
                      </Button>
                    </div>
                  </Modal.Footer>
                </>
              )}
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  );
};

export default ProfileImage;
