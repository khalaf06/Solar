import { neon } from "@neondatabase/serverless"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set")
}

export const sql = neon(process.env.DATABASE_URL)

// Database types
export interface User {
  id: number
  username: string
  email: string
  created_at: Date
}

export interface SensorReading {
  id: number
  temperature: number
  humidity: number
  power: number
  timestamp: Date
}

export interface Anomaly {
  id: number
  sensor_reading_id: number
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "NORMAL"
  temperature: number
  humidity: number
  power: number
  error_ratio: number
  detected_at: Date
  email_sent: boolean
}

export interface SystemStatus {
  id: number
  status: string
  last_check: Date
}
