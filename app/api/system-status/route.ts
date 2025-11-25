import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const result = await sql`
      SELECT * FROM system_status 
      ORDER BY updated_at DESC 
      LIMIT 1
    `

    if (result.length === 0) {
      return NextResponse.json({
        status: "Normal",
        last_check: new Date().toISOString(),
      })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Error fetching system status:", error)
    return NextResponse.json({ error: "Failed to fetch system status" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { status } = await request.json()

    await sql`
      UPDATE system_status 
      SET status = ${status}, updated_at = NOW()
      WHERE id = 1
    `

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating system status:", error)
    return NextResponse.json({ error: "Failed to update system status" }, { status: 500 })
  }
}
