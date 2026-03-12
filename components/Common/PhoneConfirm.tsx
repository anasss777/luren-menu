"use client";

import { Button, InputOTP, Modal } from "@heroui/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { svgTick } from "../svgPaths";
import { createSMSRecord, sendSms, updateSMSRecord } from "@/utils/sms";
import { getCurrentDateTime } from "@/utils/common";
import Swal from "sweetalert2";
import { useAuthContext } from "@/context/AuthContext";
import { updateUserByUsername } from "@/utils/profile";

type Props = {
  handleOTPConfirmed: (value: boolean) => void;
  phone: string;
};

const PhoneConfirm = ({ handleOTPConfirmed, phone }: Props) => {
  const t = useTranslations("signUp");
  const { resolvedTheme } = useTheme();
  const { authedUser, refreshUser } = useAuthContext();
  const [passedOTP, setPassedOTP] = useState("");
  const [OTPValue, setOTPValue] = useState<string | null>(null);
  const [timer, setTimer] = useState(0);
  const [OTPConfirmed, setOTPConfirmed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const sendOTP = async () => {
    const newOTP = Math.floor(1000 + Math.random() * 9000).toString();
    setOTPValue(newOTP);

    const message = `رقم التأكيد: ${newOTP}.
    Your OTP is: ${newOTP}.`;

    if (phone.length > 0 && newOTP) {
      await createSMSRecord(
        {
          to: Number(`965${phone}`),
          message: message,
          status: "unsent",
          error_message: "Error from Database",
          error_code: "",
          user_id: authedUser?.id || 1,
          created_at: getCurrentDateTime(),
        },
        process.env.NEXT_PUBLIC_PUBLIC_TOKEN || "",
      ).then(async (dbData) => {
        await sendSms(message, `965${phone}`).then(async (data) => {
          if (data.status === 200) {
            await updateSMSRecord(
              dbData.id,
              {
                to: Number(`965${phone}`),
                message: message,
                status: "sent",
                error_message: "",
                error_code: "",
                user_id: authedUser?.id || 1,
                created_at: getCurrentDateTime(),
              },
              process.env.NEXT_PUBLIC_PUBLIC_TOKEN || "",
            );
          } else {
            setOTPValue(null);
            console.log(`status code: ${data.status}`);

            await updateSMSRecord(
              dbData.id,
              {
                to: Number(`965${phone}`),
                message: message,
                status: "error",
                error_message: data.body,
                error_code: data.status,
                user_id: authedUser?.id || 1,
                created_at: getCurrentDateTime(),
              },
              process.env.NEXT_PUBLIC_PUBLIC_TOKEN || "",
            );

            Swal.fire({
              title: t("phoneError"),
              text: t("isPhoneKuwaiti"),
              icon: "error",
              background: resolvedTheme === "dark" ? "#171923" : "#f5f5f5",
              backdrop: true,
              timer: 5000,
              timerProgressBar: true,
              confirmButtonColor: "#6a7282",
            });
          }
        });
      });
    }
  };

  useEffect(() => {
    const confirmed = OTPValue === passedOTP;

    setOTPConfirmed(confirmed);
    handleOTPConfirmed(confirmed);

    const updateUserPhone = async () => {
      await updateUserByUsername(authedUser?.username || "", {
        phone: Number(phone),
        is_phone_verified: 1,
      });
    };

    if (confirmed) {
      updateUserPhone();
      refreshUser();
      setTimeout(() => setIsOpen(false), 800);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [OTPValue, passedOTP]);

  useEffect(() => {
    if (OTPValue && !OTPConfirmed) {
      setTimer(60); // Reset timer when OTP is generated
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            clearInterval(interval);
            setOTPValue(null); // Invalidate OTP after 1 minute
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [OTPConfirmed, OTPValue]);

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Button
        onClick={() => setIsOpen(true)}
        className={`rounded-full cursor-pointer transition-all duration-300 ease-linear ${
          OTPConfirmed
            ? "bg-green-400/80"
            : "bg-gray-500/30 hover:bg-gray-500/60"
        }`}
      >
        {svgTick}
      </Button>

      <Modal.Backdrop>
        <Modal.Container placement="center">
          <Modal.Dialog className="sm:max-w-90">
            <Modal.CloseTrigger />

            <Modal.Header className={`vFlex`}>
              <Modal.Heading className={`text-xl font-bold`}>
                {t("confirmPhone")}
              </Modal.Heading>

              <p className={`text-gray-400 text-xs -mt-4`}>{phone}</p>
            </Modal.Header>

            <Modal.Body className={`vFlex gap-2 my-2`}>
              <div className={`vFlex gap-2 text-center`}>
                {!OTPValue && (
                  <button
                    onClick={sendOTP}
                    className={`btn shadow-md bg-primary border-primary hover:bg-primary/80 hover:text-white/95`}
                  >
                    {t("verifyPhone")}
                  </button>
                )}

                {OTPValue && (
                  <div className={`vFlex gap-1 my-2`}>
                    <InputOTP
                      maxLength={4}
                      value={passedOTP}
                      onChange={setPassedOTP}
                    >
                      <InputOTP.Group>
                        <InputOTP.Slot index={0} />
                        <InputOTP.Slot index={1} />
                        <InputOTP.Slot index={2} />
                        <InputOTP.Slot index={3} />
                      </InputOTP.Group>
                    </InputOTP>

                    <p className="text-gray-500 text-xs">
                      {t("resendAfter")}
                      {timer}s
                    </p>
                  </div>
                )}
              </div>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default PhoneConfirm;
