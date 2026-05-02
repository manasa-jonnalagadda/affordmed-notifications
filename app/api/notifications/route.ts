import { NextResponse } from "next/server";

const BASE_URL = "http://20.207.122.201/evaluation-service";

export async function GET() {
  try {
    // � AUTH STEP
    const authRes = await fetch(`${BASE_URL}/auth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: process.env.NEXT_PUBLIC_EMAIL,
        name: process.env.NEXT_PUBLIC_NAME,
        rollNo: process.env.NEXT_PUBLIC_ROLL,
        accessCode: process.env.NEXT_PUBLIC_ACCESS_CODE,
        clientID: process.env.NEXT_PUBLIC_CLIENT_ID,
        clientSecret: process.env.NEXT_PUBLIC_CLIENT_SECRET,
      }),
      cache: "no-store",
    });

    const authData = await authRes.json();
    console.log("AUTH RESPONSE:", authData);

    // ❗ AUTH FAIL
    if (!authRes.ok || !authData.access_token) {
      console.error("AUTH FAILED:", authData);
      return NextResponse.json(
        {
          error: "Auth failed",
          details: authData,
        },
        { status: 401 }
      );
    }

    const token = authData.access_token;

    // 📩 FETCH NOTIFICATIONS
    const notifRes = await fetch(`${BASE_URL}/notifications`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const notifData = await notifRes.json();
    console.log("NOTIFICATIONS:", notifData);

    if (!notifRes.ok) {
      return NextResponse.json(
        {
          error: "Notifications fetch failed",
          details: notifData,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      notifications: notifData.notifications || [],
    });

  } catch (err: any) {
    console.error("SERVER ERROR:", err);

    return NextResponse.json(
      {
        error: "Server crashed",
        message: err?.message,
      },
      { status: 500 }
    );
  }
}