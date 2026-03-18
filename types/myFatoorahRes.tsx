export type InitiatePaymentRes = {
  IsSuccess: boolean;
  Message: string;
  ValidationErrors: ValidationError[]; // adjust if you know the structure
  Data: {
    PaymentMethods: PaymentMethod[];
  };
};

export type PaymentMethod = {
  PaymentMethodId: number;
  PaymentMethodAr: string;
  PaymentMethodEn: string;
  PaymentMethodCode: string;
  IsDirectPayment: boolean;
  ServiceCharge: number;
  TotalAmount: number;
  CurrencyIso: string;
  ImageUrl: string;
  IsEmbeddedSupported: boolean;
  PaymentCurrencyIso: string;
};

export type ExecutePaymentRes = {
  IsSuccess: boolean;
  Message: string;
  ValidationErrors: ValidationError[]; // Adjust this if the structure is known
  Data: {
    InvoiceId: number;
    IsDirectPayment: boolean;
    PaymentURL: string;
    CustomerReference: string;
    UserDefinedField: string | null;
    RecurringId: string;
  };
};

export type ValidationError = {
  Name: string;
  Error: string;
};
