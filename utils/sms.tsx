import { SmsRecord } from "@/types/sms";

const API_URL = "https://luren-api.vercel.app/sms_records";

// Send sms
export const sendSms = async (message: string, mobile: string) => {
  try {
    const response = await fetch("/api/send-sms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: message,
        mobile: mobile,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send message");
    }

    const data = await response.json();
    console.log("Response:", data);

    return data;
  } catch (error) {
    console.error("Error:", error);
  }
};

// Create a new SMS record
export async function createSMSRecord(
  data: Omit<SmsRecord, "id" | "updated_at" | "customer">,
  token: string,
): Promise<SmsRecord> {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to create SMS record:", error);
    throw error;
  }
}

// Update a SMS record by ID
export async function updateSMSRecord(
  id: number,
  data: Partial<SmsRecord>,
  token: string,
): Promise<SmsRecord> {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Failed to update SMS record (${id}):`, error);
    throw error;
  }
}
