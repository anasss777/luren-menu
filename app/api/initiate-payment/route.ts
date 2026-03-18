export async function POST(req: Request) {
  try {
    const { amount, currency = "KWD" } = await req.json();

    const token = process.env.NEXT_PUBLIC_MYFATOORAH_TOKEN;
    const baseURL = "https://api.myfatoorah.com/";

    const response = await fetch(`${baseURL}/v2/InitiatePayment`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        InvoiceAmount: amount,
        CurrencyIso: currency,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return new Response(
        JSON.stringify({
          error: data.Message || "API request failed",
          details: data,
        }),
        { status: response.status }
      );
    }

    return new Response(JSON.stringify(data), { status: 200 });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Server Error", details: error }),
      {
        status: 500,
      }
    );
  }
}
