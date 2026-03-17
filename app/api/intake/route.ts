import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/lib/mongodb";
import Lead from "@/models/Lead";

const intakeSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(7, "Phone number is required"),
  email: z.string().email("Valid email required").optional().or(z.literal("")),
  inquiryType: z.enum(["housing", "commercial", "partnership", "general"]),
  preferredContactMethod: z.enum(["phone", "text", "email"]),
  timeline: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = intakeSchema.parse(body);

    await connectToDatabase();

    const lead = await Lead.create({
      ...validated,
      source: "website_form",
      status: "new",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Inquiry submitted successfully.",
        leadId: lead._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("INTAKE_API_ERROR", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          errors: error.flatten(),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while submitting the inquiry.",
      },
      { status: 500 }
    );
  }
}
