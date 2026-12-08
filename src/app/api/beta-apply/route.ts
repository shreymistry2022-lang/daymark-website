import { NextResponse } from "next/server";

interface BetaApplicationPayload {
  fullName: string;
  email: string;
  platform: "android" | "ios";
  deviceModel: string;
  habitGoal?: string;
  agreedToRules: boolean;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<BetaApplicationPayload>;

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const platform = body.platform;
    const deviceModel = body.deviceModel?.trim() ?? "";
    const habitGoal = body.habitGoal?.trim() ?? "";
    const agreedToRules = Boolean(body.agreedToRules);

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid Google Play or App Store email." },
        { status: 400 }
      );
    }

    if (platform !== "android" && platform !== "ios") {
      return NextResponse.json(
        { error: "Please select Android or iOS." },
        { status: 400 }
      );
    }

    if (!deviceModel) {
      return NextResponse.json(
        { error: "Please enter your phone model (e.g., Pixel 8, iPhone 15)." },
        { status: 400 }
      );
    }

    if (!agreedToRules) {
      return NextResponse.json(
        {
          error:
            "You must agree to the 14-day continuous testing and genuine feedback rules.",
        },
        { status: 400 }
      );
    }

    const submission = {
      fullName,
      email,
      platform,
      deviceModel,
      habitGoal,
      agreedToRules,
      submittedAt: new Date().toISOString(),
    };

    // Optional webhook forwarding (e.g. Google Apps Script, Formspree, or Discord)
    const webhookUrl = process.env.BETA_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
    } else {
      console.info("[Daymark Beta Application]", JSON.stringify(submission));
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Application received! Check your inbox for your beta invite.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
