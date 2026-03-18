import { InitiatePaymentRes } from "@/types/myFatoorahRes";
import { ExecutePaymentRes } from "@/types/myFatoorahRes";
import { PaymentStatusResponse } from "@/types/paymentStatusRes";

export const initiatePayment = async (amount: number, currency = "KWD") => {
  const response = await fetch("/api/initiate-payment", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ amount, currency }),
  });

  const data: InitiatePaymentRes = await response.json();

  if (!response.ok) {
    console.error("Payment error:", data.Message || data.ValidationErrors);
    return data;
  } else {
    console.log("Payment initiated:", data);
    return data;
  }
};

type Props = {
  InvoiceValue: number;
  DisplayCurrencyIso: string;
  PaymentMethodId?: number;
  SessionId?: string;
  CustomerName?: string;
  CustomerEmail?: string;
  CustomerMobile?: string;
  CallBackUrl: string;
  ErrorUrl: string;
  Language: string;
};

export const executePayment = async ({
  InvoiceValue,
  DisplayCurrencyIso,
  PaymentMethodId,
  SessionId,
  CustomerName,
  CustomerEmail,
  CustomerMobile,
  CallBackUrl,
  ErrorUrl,
  Language,
}: Props) => {
  const response = await fetch("/api/execute-payment", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      InvoiceValue,
      DisplayCurrencyIso,
      PaymentMethodId,
      SessionId,
      CustomerName,
      CustomerEmail,
      CustomerMobile,
      CallBackUrl,
      ErrorUrl,
      Language,
    }),
  });

  const data: ExecutePaymentRes = await response.json();

  if (!response.ok) {
    console.error("ExecutePayment Error:", data.ValidationErrors);
    if (
      Array.isArray(data.ValidationErrors) &&
      data.ValidationErrors.length > 0
    ) {
      throw new Error(
        data.ValidationErrors.map(
          (ValidationError) =>
            `Name: ${ValidationError.Name}\nError: ${ValidationError.Error}`,
        ).join("\n"),
      );
    } else {
      throw new Error("Something went wrong");
    }
  }

  console.log("Payment Execution Response:", data);
  return data;
};

export const getPaymentstatus = async (invoiceId: string) => {
  const response = await fetch("/api/get-payment-status", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ Key: invoiceId, keyType: "InvoiceId" }),
  });

  const data: PaymentStatusResponse = await response.json();

  if (!response.ok) {
    console.error(
      "Error getting payment status:",
      data.Message || data.ValidationErrors,
    );
    return data;
  } else {
    console.log("Payment Status:", data);
    return data;
  }
};
