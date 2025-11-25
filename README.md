# SolarGuard - PV Energy Monitoring System

A comprehensive solar panel monitoring system with anomaly detection, built with Next.js.

## Features

- **Real-time Monitoring**: Track temperature, humidity, and power output from ESP32 sensors
- **Anomaly Detection**: ML-powered anomaly detection with email alerts
- **MQTT Integration**: Receive real-time data from ESP32 devices
- **Historical Analysis**: View and filter past anomalies
- **Email Alerts**: Automatic notifications for critical anomalies

## Setup Instructions

### 1. Database Setup

Run the SQL script to create tables:
\`\`\`bash
# The script 001-create-tables.sql will create all necessary tables
\`\`\`

### 2. Environment Variables

Add these environment variables to your Vercel project:

\`\`\`env
# Database (already configured via Neon integration)
DATABASE_URL=your_neon_database_url

# MQTT Configuration
MQTT_BROKER_URL=mqtt://your-mqtt-broker.com
MQTT_TOPIC=solarguard/sensor/data

# ML Service
ML_SERVICE_URL=http://your-ml-service.com/predict

# Email Alerts (optional - using Resend)
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=alerts@solarguard.com
ALERT_EMAIL_TO=admin@yourdomain.com
\`\`\`

### 3. ESP32 Configuration

Configure your ESP32 to publish sensor data to the MQTT broker with this format:

\`\`\`json
{
  "temperature": 26.5,
  "humidity": 53.7,
  "power": 1.03
}
\`\`\`

### 4. ML Service Integration

Your ML microservice should accept POST requests with this format:

**Request:**
\`\`\`json
{
  "temperature": 26.5,
  "humidity": 53.7,
  "power": 1.03,
  "time": "2024-11-20T14:32:15Z"
}
\`\`\`

**Response:**
\`\`\`json
{
  "is_anomaly": true,
  "severity": "CRITICAL",
  "error_ratio": 3.2,
  "confidence": 0.95
}
\`\`\`

### 5. MQTT Background Service

To receive data from ESP32 devices, you'll need to set up an MQTT client that runs continuously. You can:

- Deploy a separate Node.js service that subscribes to MQTT topics
- Use a serverless function with MQTT over WebSocket
- Set up a long-running process on a server

The MQTT client should:
1. Subscribe to the configured MQTT topic
2. Receive sensor data from ESP32
3. POST data to `/api/mqtt/process-data`

Example MQTT client code (Node.js):
\`\`\`javascript
const mqtt = require('mqtt');

const client = mqtt.connect(process.env.MQTT_BROKER_URL);

client.on('connect', () => {
  client.subscribe('solarguard/sensor/data');
});

client.on('message', async (topic, message) => {
  const data = JSON.parse(message.toString());
  
  await fetch('https://your-app.vercel.app/api/mqtt/process-data', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
});
\`\`\`

## Default Login

- Username: `admin`
- Password: `admin123`

## How It Works

1. **ESP32** sends sensor data (temperature, humidity, power) via MQTT
2. **MQTT Client** receives data and forwards to the Next.js API
3. **API** stores data in Neon database and calls ML service
4. **ML Service** predicts if there's an anomaly
5. **Email Alert** is sent if anomaly is detected
6. **Dashboard** displays real-time and historical data
7. **Anomaly History** page shows all detected anomalies with filters

## Tech Stack

- Next.js 16 (App Router)
- Neon PostgreSQL
- MQTT for IoT communication
- Recharts for data visualization
- TailwindCSS for styling
- shadcn/ui components
