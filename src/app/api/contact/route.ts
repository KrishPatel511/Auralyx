import { NextRequest, NextResponse } from "next/server";
import { guardFormRequest } from "@/src/lib/spamGuard";
import { contactSchema } from "@/src/lib/validations/contact.schema";

/**
 * Demo endpoint: validates the enquiry and acknowledges it. Nothing is stored
 * and no email is sent. Connect a mail provider or database here to go live.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const blocked = guardFormRequest(req, body);
    if (blocked) return blocked;

    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message ?? "Invalid form data",
        },
        { status: 400 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 },
    );
  }
}
