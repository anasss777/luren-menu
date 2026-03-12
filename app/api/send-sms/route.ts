import { NextResponse } from "next/server";
import https from "https";

export async function POST(req: Request): Promise<Response> {
  try {
    const { message, mobile } = await req.json();

    const postData = `username=${encodeURIComponent(
      process.env.NEXT_PUBLIC_KWT_SMS_USERNAME || ""
    )}&password=${encodeURIComponent(
      process.env.NEXT_PUBLIC_KWT_SMS_PASSWORD || ""
    )}&sender=${encodeURIComponent(
      process.env.NEXT_PUBLIC_KWT_SMS_SENDER || ""
    )}&message=${encodeURIComponent(message)}&mobile=${encodeURIComponent(
      mobile
    )}&lang=3`;

    const options = {
      hostname: "www.kwtsms.com",
      port: 443,
      path: "/API/send/",
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Content-Length": Buffer.byteLength(postData),
      },
    };

    return new Promise((resolve, reject) => {
      const proxyReq = https.request(options, (proxyRes) => {
        let data = "";

        proxyRes.on("data", (chunk) => {
          data += chunk;
        });

        proxyRes.on("end", () => {
          resolve(
            NextResponse.json({
              status: proxyRes.statusCode,
              body: data,
            })
          );
        });
      });

      proxyReq.on("error", (error) => {
        reject(NextResponse.json({ error: error.message }, { status: 500 }));
      });

      proxyReq.write(postData);
      proxyReq.end();
    });
  } catch (error) {
    return NextResponse.json(
      { error: `Failed to process the request. Error: ${error}` },
      { status: 500 }
    );
  }
}
