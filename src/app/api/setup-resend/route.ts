import { NextResponse } from "next/server";
import { Resend } from "resend";
import fs from "fs";
import path from "path";

export async function GET() {
  const apiKey = process.env.RESEND_API_KEY;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || "arthixmediaworks@gmail.com";

  let maskedKey = "";
  if (apiKey) {
    if (apiKey.length > 12) {
      maskedKey = `${apiKey.substring(0, 7)}...${apiKey.substring(apiKey.length - 4)}`;
    } else {
      maskedKey = "Configured (Hidden)";
    }
  }

  return NextResponse.json({
    configured: Boolean(apiKey && apiKey.trim().length > 0),
    apiKeyMasked: maskedKey,
    receiverEmail,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { apiKey, receiverEmail } = body;

    if (!apiKey || typeof apiKey !== "string" || !apiKey.trim()) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid Resend API Key." },
        { status: 400 }
      );
    }

    const trimmedApiKey = apiKey.trim();
    const targetEmail = (receiverEmail && typeof receiverEmail === "string" && receiverEmail.trim()) 
      ? receiverEmail.trim() 
      : (process.env.CONTACT_RECEIVER_EMAIL || "arthixmediaworks@gmail.com");

    if (!trimmedApiKey.startsWith("re_")) {
      return NextResponse.json(
        { success: false, message: "Resend API Keys usually start with 're_'. Please verify your key format." },
        { status: 400 }
      );
    }

    // 1. Test the API Key with Resend
    const resend = new Resend(trimmedApiKey);
    const { data, error } = await resend.emails.send({
      from: "Arthix Website <onboarding@resend.dev>",
      to: targetEmail,
      subject: "✅ Resend API Key Setup Successful - Arthix Media Works",
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #ffffff; color: #111827;">
          <div style="text-align: center; margin-bottom: 24px;">
            <h1 style="color: #FF5C00; margin: 0; font-size: 24px; font-weight: 700;">Arthix Media Works</h1>
            <p style="color: #6b7280; margin-top: 4px; font-size: 14px;">API Integration Verification</p>
          </div>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <h2 style="color: #10b981; font-size: 18px; margin-top: 0;">🎉 Resend Connected Successfully!</h2>
          <p style="font-size: 15px; line-height: 1.6;">
            Your Resend API Key has been verified and updated in your website environment. Contact form submissions will now be delivered directly to this email address.
          </p>
          <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; padding: 16px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 4px 0; font-size: 14px;"><strong>Target Receiver Email:</strong> ${targetEmail}</p>
            <p style="margin: 4px 0; font-size: 14px;"><strong>API Key Prefix:</strong> <code>${trimmedApiKey.substring(0, 9)}...</code></p>
            <p style="margin: 4px 0; font-size: 14px;"><strong>Tested At:</strong> ${new Date().toLocaleString()}</p>
          </div>
          <p style="font-size: 13px; color: #6b7280; line-height: 1.5;">
            Note: If using the default <code>onboarding@resend.dev</code> sender, Resend only allows sending to the email address registered on your Resend account. To send to any recipient address, verify your domain in the Resend dashboard under <strong>Domains</strong>.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API key test error:", error);
      return NextResponse.json(
        {
          success: false,
          message: `Resend API Error: ${error.message}. Please verify that the API Key is correct and has full sending permissions.`,
        },
        { status: 400 }
      );
    }

    // 2. Update process.env in memory for immediate runtime reflection
    process.env.RESEND_API_KEY = trimmedApiKey;
    process.env.CONTACT_RECEIVER_EMAIL = targetEmail;

    // 3. Persist to .env file on disk
    try {
      const envPath = path.join(process.cwd(), ".env");
      let envContent = "";
      if (fs.existsSync(envPath)) {
        envContent = fs.readFileSync(envPath, "utf8");
      }

      const envLines = envContent.split(/\r?\n/);
      let apiKeyUpdated = false;
      let emailUpdated = false;

      const newLines = envLines.map((line) => {
        if (line.trim().startsWith("RESEND_API_KEY=")) {
          apiKeyUpdated = true;
          return `RESEND_API_KEY="${trimmedApiKey}"`;
        }
        if (line.trim().startsWith("CONTACT_RECEIVER_EMAIL=")) {
          emailUpdated = true;
          return `CONTACT_RECEIVER_EMAIL="${targetEmail}"`;
        }
        return line;
      });

      if (!apiKeyUpdated) {
        newLines.push(`RESEND_API_KEY="${trimmedApiKey}"`);
      }
      if (!emailUpdated) {
        newLines.push(`CONTACT_RECEIVER_EMAIL="${targetEmail}"`);
      }

      fs.writeFileSync(envPath, newLines.filter((l, idx, arr) => idx === 0 || l !== "" || arr[idx-1] !== "").join("\n"), "utf8");
    } catch (fsError) {
      console.warn("Could not write to .env file on disk:", fsError);
    }

    return NextResponse.json({
      success: true,
      message: `API Key verified and updated! Verification email sent to ${targetEmail} (Resend Email ID: ${data?.id || 'OK'}).`,
      apiKeyMasked: `${trimmedApiKey.substring(0, 7)}...${trimmedApiKey.substring(trimmedApiKey.length - 4)}`,
      receiverEmail: targetEmail,
    });
  } catch (error) {
    console.error("Error in setup-resend route:", error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Failed to process request.",
      },
      { status: 500 }
    );
  }
}
