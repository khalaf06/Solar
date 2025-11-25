import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

// GET - Fetch latest sensor readings
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const hours = Number.parseInt(searchParams.get("hours") || "24")

    const readings = await sql`
      SELECT * FROM sensor_readings 
      WHERE timestamp >= NOW() - INTERVAL '${hours} hours'
      ORDER BY timestamp DESC
      LIMIT 100
    `

    return NextResponse.json(readings)
  } catch (error) {
    console.error("Error fetching sensor data:", error)
    return NextResponse.json({ error: "Failed to fetch sensor data" }, { status: 500 })
  }
}

// POST - Store new sensor reading from ESP32/MQTT
export async function POST(request: NextRequest) {
  try {
    const { temperature, humidity, power } = await request.json()

    const result = await sql`
      INSERT INTO sensor_readings (temperature, humidity, power, timestamp)
      VALUES (${temperature}, ${humidity}, ${power}, NOW())
      RETURNING *
    `

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Error storing sensor data:", error)
    return NextResponse.json({ error: "Failed to store sensor data" }, { status: 500 })
  }
}
