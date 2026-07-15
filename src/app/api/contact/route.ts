import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate the request body against the schema
    const validationResult = contactFormSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, phone, company, message } = validationResult.data;

    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      const resend = new Resend(apiKey);
      
      const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || "arthixmediaworks@gmail.com";
      
      const { data, error } = await resend.emails.send({
        from: "Arthix Leads <onboarding@resend.dev>",
        to: receiverEmail,
        subject: `New Lead: ${name} - ${company || "Website Inquiry"}`,
        text: `
You have a new contact form submission from your website.

DETAILS:
Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Company: ${company || "Not provided"}

MESSAGE:
${message}
        `,
      });

      if (error) {
        throw new Error(`Resend API Error: ${error.message}`);
      }

      console.log("Contact form email sent successfully via Resend. ID:", data?.id);
    } else {
      console.warn("RESEND_API_KEY is not defined. Logged submission to console:");
      console.log({
        name,
        email,
        phone,
        company,
        message,
        timestamp: new Date().toISOString(),
      });
    }

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been successfully received.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in contact API route:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
