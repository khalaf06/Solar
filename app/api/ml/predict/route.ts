import { type NextRequest, NextResponse } from "next/server"
import { ML_SERVICE_URL } from "@/lib/mqtt-client"

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Call your hosted ML microservice
    const response = await fetch(ML_SERVICE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        temperature: data.temperature,
        humidity: data.humidity,
        power: data.power,
        time: data.time || new Date().toISOString(),
      }),
    })

    if (!response.ok) {
      throw new Error("ML service request failed")
    }

    const prediction = await response.json()

    return NextResponse.json(prediction)
  } catch (error) {
    console.error("ML prediction error:", error)
    return NextResponse.json(
      {
        error: "Failed to get prediction",
        // Fallback response
        is_anomaly: false,
        severity: "NORMAL",
      },
      { status: 500 },
    )
  }
}
