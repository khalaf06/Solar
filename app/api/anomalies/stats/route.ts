import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const critical = await sql`SELECT COUNT(*) as count FROM anomalies WHERE severity = 'CRITICAL'`
    const highMedium = await sql`SELECT COUNT(*) as count FROM anomalies WHERE severity IN ('HIGH', 'MEDIUM')`
    const total = await sql`SELECT COUNT(*) as count FROM anomalies`

    return NextResponse.json({
      critical: Number.parseInt(critical[0].count),
      highMedium: Number.parseInt(highMedium[0].count),
      total: Number.parseInt(total[0].count),
    })
  } catch (error) {
    console.error("Error fetching anomaly stats:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
