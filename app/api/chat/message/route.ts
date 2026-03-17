import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = String(body.message || "").toLowerCase();

    let reply =
      "Thanks for reaching out. We can help with housing, commercial space, partnership opportunities, or general property questions. You can also call our main line for immediate help.";

    if (message.includes("housing")) {
      reply =
        "We can help with housing inquiries. Please tell us your timeline, the type of housing you’re looking for, and the best phone number to reach you.";
    } else if (message.includes("commercial")) {
      reply =
        "We can help with commercial space. Tell us what kind of business space you need, your preferred timeline, and the best contact number for follow-up.";
    } else if (message.includes("partner") || message.includes("investment")) {
      reply =
        "We welcome partnership and investment conversations. Please share your name, best number, and a short note about the opportunity you’d like to discuss.";
    } else if (message.includes("phone") || message.includes("call")) {
      reply =
        "You can call the main line shown on the website, and a receptionist will pick up your call right away.";
    }

    return NextResponse.json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("CHAT_MESSAGE_ERROR", error);

    return NextResponse.json(
      {
        success: false,
        reply:
          "Sorry, something went wrong. Please try again or call the main line for immediate help.",
      },
      { status: 500 }
    );
  }
}