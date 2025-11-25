import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

// GET - Fetch anomalies with filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const severity = searchParams.get("severity")
    const dateFrom = searchParams.get("dateFrom")
    const dateTo = searchParams.get("dateTo")

    let query = `
      SELECT * FROM anomalies 
      WHERE 1=1
    `

    const params: any[] = []
    let paramIndex = 1

    if (severity && severity !== "All Severities") {
      query += ` AND severity = $${paramIndex}`
      params.push(severity)
      paramIndex++
    }

    if (dateFrom) {
      query += ` AND detected_at >= $${paramIndex}`
      params.push(dateFrom)
      paramIndex++
    }

    if (dateTo) {
      query += ` AND detected_at <= $${paramIndex}`
      params.push(dateTo)
      paramIndex++
    }

    query += " ORDER BY detected_at DESC LIMIT 100"

    const anomalies = await sql(query, params)

    return NextResponse.json(anomalies)
  } catch (error) {
    console.error("Error fetching anomalies:", error)
    return NextResponse.json({ error: "Failed to fetch anomalies" }, { status: 500 })
  }
}

// POST - Create new anomaly
export async function POST(request: NextRequest) {
  try {
    const { sensor_reading_id, severity, temperature, humidity, power, error_ratio } = await request.json()

    const result = await sql`
      INSERT INTO anomalies (sensor_reading_id, severity, temperature, humidity, power, error_ratio, detected_at)
      VALUES (${sensor_reading_id}, ${severity}, ${temperature}, ${humidity}, ${power}, ${error_ratio}, NOW())
      RETURNING *
    `

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Error creating anomaly:", error)
    return NextResponse.json({ error: "Failed to create anomaly" }, { status: 500 })
  }
}
