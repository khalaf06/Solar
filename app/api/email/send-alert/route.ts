import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { severity, temperature, humidity, power, error_ratio, timestamp } = await request.json()

    // In production, use an email service like Resend, SendGrid, or AWS SES
    const emailData = {
      to: process.env.ALERT_EMAIL_TO || "admin@solarguard.com",
      subject: `[${severity}] SolarGuard Anomaly Alert`,
      html: `
        <h2>Anomaly Detected in Solar Panel System</h2>
        <p><strong>Severity:</strong> ${severity}</p>
        <p><strong>Temperature:</strong> ${temperature}°C</p>
        <p><strong>Humidity:</strong> ${humidity}%</p>
        <p><strong>Power:</strong> ${power} kW</p>
        <p><strong>Error Ratio:</strong> ${error_ratio}x</p>
        <p><strong>Timestamp:</strong> ${timestamp}</p>
        <hr />
        <p>Please check the SolarGuard dashboard for more details.</p>
      `,
    }

    console.log("[v0] Email alert would be sent:", emailData)

    // Simulate email sending
    // In production, uncomment and configure your email service:
    // const response = await fetch('https://api.resend.com/emails', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(emailData),
    // });

    return NextResponse.json({ success: true, message: "Alert email sent" })
  } catch (error) {
    console.error("Email alert error:", error)
    return NextResponse.json({ error: "Failed to send email alert" }, { status: 500 })
  }
}
