// MQTT Client configuration for ESP32 communication
// This would run as a background service

export interface ESP32Data {
  temperature: number
  humidity: number
  power: number
  timestamp: Date
}

export interface MLPredictionRequest {
  temperature: number
  humidity: number
  power: number
  time: string
}

export interface MLPredictionResponse {
  is_anomaly: boolean
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "NORMAL"
  error_ratio?: number
  confidence?: number
}

// Configuration
export const MQTT_CONFIG = {
  broker: process.env.MQTT_BROKER_URL || "mqtt://broker.hivemq.com",
  topic: process.env.MQTT_TOPIC || "solarguard/sensor/data",
  clientId: `solarguard_${Math.random().toString(16).slice(3)}`,
}

export const ML_SERVICE_URL = process.env.ML_SERVICE_URL || "http://localhost:5000/predict"

// Email configuration
export const EMAIL_CONFIG = {
  from: process.env.EMAIL_FROM || "alerts@solarguard.com",
  to: process.env.ALERT_EMAIL_TO || "admin@solarguard.com",
  apiKey: process.env.RESEND_API_KEY || "",
}
