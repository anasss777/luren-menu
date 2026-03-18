import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const token = process.env.NEXT_PUBLIC_MYFATOORAH_TOKEN;
  const baseURL = "https://api.myfatoorah.com";

  const requestBody = await req.json();

  const response = await fetch(`${baseURL}/v2/GetPaymentStatus`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  const data = await response.json();

  if (!response.ok) {
    return NextResponse.json(
      { error: data?.Message || "Server Error" },
      { status: response.status }
    );
  }

  return NextResponse.json(data);
}
