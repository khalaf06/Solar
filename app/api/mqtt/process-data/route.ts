import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

// This endpoint processes data from MQTT and triggers ML prediction
export async function POST(request: NextRequest) {
  try {
    const { temperature, humidity, power } = await request.json()

    // 1. Store sensor reading
    const sensorResult = await sql`
      INSERT INTO sensor_readings (temperature, humidity, power, timestamp)
      VALUES (${temperature}, ${humidity}, ${power}, NOW())
      RETURNING *
    `

    const sensorReading = sensorResult[0]

    // 2. Call ML service for prediction
    const mlResponse = await fetch(`${request.nextUrl.origin}/api/ml/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        temperature,
        humidity,
        power,
        time: new Date().toISOString(),
      }),
    })

    const mlPrediction = await mlResponse.json()

    // 3. If anomaly detected, store it and send email
    if (mlPrediction.is_anomaly) {
      const anomalyResult = await sql`
        INSERT INTO anomalies (sensor_reading_id, severity, temperature, humidity, power, error_ratio, detected_at)
        VALUES (${sensorReading.id}, ${mlPrediction.severity}, ${temperature}, ${humidity}, ${power}, ${mlPrediction.error_ratio || 0}, NOW())
        RETURNING *
      `

      // Send email alert
      await fetch(`${request.nextUrl.origin}/api/email/send-alert`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          severity: mlPrediction.severity,
          temperature,
          humidity,
          power,
          error_ratio: mlPrediction.error_ratio || 0,
          timestamp: new Date().toISOString(),
        }),
      })

      return NextResponse.json({
        success: true,
        anomaly_detected: true,
        anomaly: anomalyResult[0],
      })
    }

    return NextResponse.json({
      success: true,
      anomaly_detected: false,
      sensor_reading: sensorReading,
    })
  } catch (error) {
    console.error("MQTT data processing error:", error)
    return NextResponse.json({ error: "Failed to process MQTT data" }, { status: 500 })
  }
}
