export type SmsRecord = {
  id: number;
  to: number;
  message: string;
  status: string | null;
  error_message: string | null;
  error_code: string | null;
  user_id: number | null;
  customer: string | null;
  created_at: string;
  updated_at: string | null;
};
