"use client"

import { useEffect, useState } from "react"
import Head from "next/head"
import { Sidebar } from "@/components/sidebar"
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Bar,
  BarChart,
  Legend,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export default function DashboardPage() {
  const [currentDateTime, setCurrentDateTime] = useState("")
  const [currentTemp, setCurrentTemp] = useState("--")
  const [currentHumidity, setCurrentHumidity] = useState("--")
  const [currentPower, setCurrentPower] = useState("--")
  const [systemStatus, setSystemStatus] = useState("Normal")
  const [statusClass, setStatusClass] = useState("normal")
  const [lastCheck, setLastCheck] = useState("--")

  const environmentData = [
    { time: "06:00", temperature: 18, humidity: 70 },
    { time: "09:00", temperature: 22, humidity: 65 },
    { time: "12:00", temperature: 28, humidity: 55 },
    { time: "15:00", temperature: 32, humidity: 50 },
    { time: "18:00", temperature: 28, humidity: 58 },
    { time: "21:00", temperature: 22, humidity: 65 },
  ]

  const powerData = [
    { time: "00:00", power: 0 },
    { time: "03:00", power: 0 },
    { time: "06:00", power: 0.2 },
    { time: "09:00", power: 0.8 },
    { time: "12:00", power: 1.2 },
    { time: "15:00", power: 1.0 },
    { time: "18:00", power: 0.6 },
    { time: "21:00", power: 0.1 },
  ]

  // Date time
  useEffect(() => {
    const update = () => setCurrentDateTime(new Date().toLocaleString())
    update()
    const t = setInterval(update, 60000)
    return () => clearInterval(t)
  }, [])

  // Fake real-time data simulation
  useEffect(() => {
    const update = () => {
      const temp = (20 + Math.random() * 15).toFixed(1)
      const humidity = (40 + Math.random() * 40).toFixed(1)
      const power = (0.8 + Math.random() * 0.5).toFixed(2)

      setCurrentTemp(temp)
      setCurrentHumidity(humidity)
      setCurrentPower(power)
      setLastCheck(new Date().toLocaleTimeString())

      const t = parseFloat(temp)
      const h = parseFloat(humidity)
      const p = parseFloat(power)

      if (t > 40 || h > 85 || p < 0.5) {
        setSystemStatus("Warning")
        setStatusClass("warning")
      } else {
        setSystemStatus("Normal")
        setStatusClass("normal")
      }
    }

    update()
    const interval = setInterval(update, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Correct way to load Remix Icons */}
      <Head>
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css"
          rel="stylesheet"
        />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-[#3bd46f] via-[#1e7e34] to-[#0d5e24]">
        <Sidebar />

        <main className="ml-[250px] min-h-screen p-8">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between rounded-[15px] bg-white/95 p-5 shadow">
            <div>
              <h1 className="text-[28px] font-bold text-[#1e7e34]">Dashboard</h1>
              <p className="mt-1 text-sm text-[#555]">{currentDateTime || "Loading..."}</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="mb-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* Temperature */}
            <StatCard
              label="Temperature"
              icon="ri-temp-hot-line"
              value={`${currentTemp}°C`}
            />

            {/* Humidity */}
            <StatCard
              label="Humidity"
              icon="ri-water-percent-line"
              value={`${currentHumidity}%`}
            />

            {/* Power */}
            <StatCard
              label="Power Output"
              icon="ri-sun-line"
              value={`${currentPower} kW`}
            />

            {/* Status */}
            <div className="rounded-[15px] bg-white/95 p-6 shadow">
              <div className="mb-4 flex items-center justify-between">
                <div className="text-sm font-semibold uppercase text-[#666]">System Status</div>
                <i className="ri-battery-2-line text-[40px] text-[#1e7e34] opacity-90"></i>
              </div>

              <div className="text-[32px] font-bold text-[#333]">
                <span
                  className={`inline-block rounded-[20px] px-4 py-1.5 text-xs font-semibold ${
                    statusClass === "normal"
                      ? "bg-[#e6f7ed] text-[#28a745]"
                      : "bg-[#fff3cd] text-[#ffc107]"
                  }`}
                >
                  {systemStatus}
                </span>
              </div>

              <div className="mt-2.5 text-[13px] text-[#666]">
                Last check: <span>{lastCheck}</span>
              </div>
            </div>
          </div>

          {/* Power Chart */}
          <ChartCard
            title="Power Generation (Last 24 Hours)"
            icon="ri-sun-line"
            height={300}
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={powerData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="power"
                  stroke="#1e7e34"
                  strokeWidth={2}
                  name="Power (kW)"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Environment Chart */}
          <ChartCard
            title="Environmental Conditions"
            icon="ri-temp-hot-line"
            height={300}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={environmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="temperature" fill="rgba(255, 99, 132, 0.5)" />
                <Bar dataKey="humidity" fill="rgba(54, 162, 235, 0.5)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </main>
      </div>
    </>
  )
}

/* ----------------- HELPERS ------------------ */

function StatCard({
  label,
  icon,
  value,
}: {
  label: string
  icon: string
  value: string
}) {
  return (
    <div className="rounded-[15px] bg-white/95 p-6 shadow hover:-translate-y-1 transition">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm font-semibold uppercase text-[#666]">{label}</div>
        <i className={`${icon} text-[40px] text-[#1e7e34] opacity-90`}></i>
      </div>
      <div className="text-[32px] font-bold text-[#333]">{value}</div>
    </div>
  )
}

function ChartCard({
  title,
  icon,
  height,
  children,
}: {
  title: string
  icon: string
  height: number
  children: React.ReactNode
}) {
  return (
    <div className="mb-5 rounded-[15px] bg-white/95 p-6 shadow">
      <h3 className="mb-5 flex items-center gap-3 text-lg font-semibold text-[#1e7e34]">
        <i className={`${icon} text-[26px]`}></i>
        {title}
      </h3>
      <div className="relative" style={{ height }}>
        <ChartContainer className="h-full">{children}</ChartContainer>
      </div>
    </div>
  )
}
