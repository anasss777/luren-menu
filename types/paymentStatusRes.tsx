import { ValidationError } from "./myFatoorahRes";

export type PaymentStatusResponse = {
  IsSuccess: boolean;
  Message: string;
  ValidationErrors: ValidationError;
  Data?: {
    InvoiceId: number;
    InvoiceStatus: string;
    InvoiceReference: string;
    CustomerReference: string;
    CreatedDate: string; // ISO Date string
    ExpiryDate: string;
    ExpiryTime: string;
    InvoiceValue: number;
    Comments: string;
    CustomerName: string;
    CustomerMobile: string | null;
    CustomerEmail: string;
    UserDefinedField: string | null;
    InvoiceDisplayValue: string;
    DueDeposit: number;
    DepositStatus: string;
    // InvoiceItems: any[]; // You can define this more specifically if you know the structure
    InvoiceTransactions?: {
      TransactionDate: string;
      PaymentGateway: string;
      ReferenceId: string;
      TrackId: string;
      TransactionId: string;
      PaymentId: string;
      AuthorizationId: string;
      TransactionStatus: string;
      TransationValue: string;
      CustomerServiceCharge: string;
      TotalServiceCharge: string;
      DueValue: string;
      PaidCurrency: string;
      PaidCurrencyValue: string;
      VatAmount: string;
      IpAddress: string;
      Country: string;
      Currency: string;
      Error: string | null;
      CardNumber: string | null;
      ErrorCode: string;
    }[];
    // Suppliers: any[]; // You can define this if you have supplier data structure
  };
};
