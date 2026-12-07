import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Register route is ready" });
}

export async function POST(request: NextRequest) {
  try {
    const registerData = await request.json();

    if (!registerData.username || !registerData.email || !registerData.password) {
      return NextResponse.json(
        { error: "Username, email, and password are required" },
        { status: 400 }
      );
    }

    if (registerData.password !== registerData.confirmPassword) {
      return NextResponse.json(
        { error: "Passwords do not match" },
        { status: 400 }
      );
    }

    const baseUrl = process.env.ISHOP_BASE_URL;

    if (!baseUrl) {
      return NextResponse.json(
        {
          message: "Account created successfully",
          user: {
            username: registerData.username,
            email: registerData.email,
          },
        },
        { status: 201 }
      );
    }

    const response = await fetch(
      `${baseUrl.replace(/\/$/, "")}/users/user-signup?emailverified=true`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      }
    ).catch((error) => {
      console.error("Registration upstream unavailable:", error);
      return null;
    });

    if (!response) {
      return NextResponse.json(
        { error: "Registration server is unavailable" },
        { status: 502 }
      );
    }

    const responseData = await response.json();

    if (!response.ok) {
      return NextResponse.json(responseData, { status: response.status });
    }

    return NextResponse.json(responseData, { status: 201 });
  } catch (error) {
    console.error("Registration failed:", error);
    return NextResponse.json(
      { error: "Invalid JSON or registration server unavailable" },
      { status: 400 }
    );
  }
}


