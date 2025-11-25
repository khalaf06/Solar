"use client"

import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"

interface Anomaly {
  id: number
  severity: string
  temperature: number
  humidity: number
  power: number
  error_ratio: number
  detected_at: string
  description: string
}

export default function AnomaliesPage() {
  const [anomalies, setAnomalies] = useState<Anomaly[]>([])
  const [severityFilter, setSeverityFilter] = useState("")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [selectedAnomaly, setSelectedAnomaly] = useState<Anomaly | null>(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const mockAnomalies = [
      {
        id: 1,
        detected_at: "2024-11-20 14:32:15",
        severity: "critical",
        temperature: 58,
        humidity: 25,
        power: 0.3,
        error_ratio: 3.2,
        description: "High temperature with low power output",
      },
      {
        id: 2,
        detected_at: "2024-11-20 13:15:42",
        severity: "high",
        temperature: 45,
        humidity: 70,
        power: 0.5,
        error_ratio: 2.1,
        description: "Thermal degradation detected",
      },
      {
        id: 3,
        detected_at: "2024-11-20 11:45:20",
        severity: "medium",
        temperature: 35,
        humidity: 55,
        power: 0.7,
        error_ratio: 1.5,
        description: "Minor deviation from normal",
      },
      {
        id: 4,
        detected_at: "2024-11-20 10:20:10",
        severity: "critical",
        temperature: 25,
        humidity: 60,
        power: 0.05,
        error_ratio: 4.8,
        description: "Very low power output - Critical failure",
      },
      {
        id: 5,
        detected_at: "2024-11-20 09:30:05",
        severity: "normal",
        temperature: 28,
        humidity: 58,
        power: 1.1,
        error_ratio: 0.9,
        description: "Normal operation",
      },
      {
        id: 6,
        detected_at: "2024-11-19 16:45:30",
        severity: "high",
        temperature: 52,
        humidity: 30,
        power: 0.4,
        error_ratio: 2.5,
        description: "Overheating detected",
      },
      {
        id: 7,
        detected_at: "2024-11-19 14:20:15",
        severity: "medium",
        temperature: 32,
        humidity: 65,
        power: 0.8,
        error_ratio: 1.3,
        description: "Slight performance drop",
      },
      {
        id: 8,
        detected_at: "2024-11-19 12:10:40",
        severity: "critical",
        temperature: 60,
        humidity: 20,
        power: 0.2,
        error_ratio: 5.2,
        description: "Severe thermal stress",
      },
      {
        id: 9,
        detected_at: "2024-11-19 10:05:25",
        severity: "high",
        temperature: 48,
        humidity: 35,
        power: 0.45,
        error_ratio: 2.3,
        description: "High temperature anomaly",
      },
      {
        id: 10,
        detected_at: "2024-11-18 15:30:10",
        severity: "medium",
        temperature: 33,
        humidity: 62,
        power: 0.75,
        error_ratio: 1.4,
        description: "Minor efficiency loss",
      },
    ]
    setAnomalies(mockAnomalies)

    // Set default date filters
    const today = new Date()
    setDateTo(today.toISOString().split("T")[0])
    const lastWeek = new Date()
    lastWeek.setDate(today.getDate() - 7)
    setDateFrom(lastWeek.toISOString().split("T")[0])
  }, [])

  const applyFilters = () => {
    // Filter logic can be added here
  }

  const exportToCSV = () => {
    let csv = "ID,Date,Severity,Temp,Humidity,Power,Error Ratio,Description\n"
    anomalies.forEach((a) => {
      csv += `${a.id},${a.detected_at},${a.severity},${a.temperature},${a.humidity},${a.power},${a.error_ratio},${a.description}\n`
    })
    const blob = new Blob([csv], { type: "text/csv" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "anomaly_history.csv"
    link.click()
  }

  const showDetails = (id: number) => {
    const anomaly = anomalies.find((a) => a.id === id)
    setSelectedAnomaly(anomaly)
    setShowModal(true)
  }

  const getSeverityClass = (severity: string) => {
    const classes = {
      critical: "bg-[#fee] text-[#dc3545]",
      high: "bg-[#fff3cd] text-[#ff8c00]",
      medium: "bg-[#fff3cd] text-[#ffc107]",
      normal: "bg-[#e6f7ed] text-[#28a745]",
    }
    return classes[severity as keyof typeof classes] || classes.normal
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4fe68a] via-[#28a745] to-[#1e7e34]">
      <Sidebar />

      <main className="ml-[250px] min-h-screen p-8">
        {/* Header */}
        <div className="mb-8 rounded-[15px] bg-white/95 p-5 shadow-[0_2px_10px_rgba(0,0,0,0.1)] backdrop-blur-sm">
          <h1 className="flex items-center gap-3 text-[28px] font-bold text-[#1e7e34]">Anomaly History</h1>
          <p className="mt-1 text-sm text-[#555]">View and analyze past anomalies detected by the system</p>
        </div>

        {/* Stats Row */}
        <div className="mb-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-[15px] bg-white/95 p-5 shadow-[0_2px_10px_rgba(0,0,0,0.1)] backdrop-blur-sm">
            <h3 className="mb-2.5 text-sm text-[#666]">Critical</h3>
            <div className="text-[32px] font-bold text-[#dc3545]">12</div>
          </div>
          <div className="rounded-[15px] bg-white/95 p-5 shadow-[0_2px_10px_rgba(0,0,0,0.1)] backdrop-blur-sm">
            <h3 className="mb-2.5 text-sm text-[#666]">High/Medium</h3>
            <div className="text-[32px] font-bold text-[#ff8c00]">45</div>
          </div>
          <div className="rounded-[15px] bg-white/95 p-5 shadow-[0_2px_10px_rgba(0,0,0,0.1)] backdrop-blur-sm">
            <h3 className="mb-2.5 text-sm text-[#666]">Total Detected</h3>
            <div className="text-[32px] font-bold text-[#28a745]">127</div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-end gap-4 rounded-[15px] bg-white/95 p-5 shadow-[0_2px_10px_rgba(0,0,0,0.1)] backdrop-blur-sm">
          <div className="flex-1 min-w-[200px]">
            <label className="mb-2 block text-sm font-semibold text-[#666]">Severity</label>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full rounded-lg border-2 border-[#e0e0e0] p-2.5 text-sm"
            >
              <option value="">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="normal">Normal</option>
            </select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="mb-2 block text-sm font-semibold text-[#666]">Date From</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full rounded-lg border-2 border-[#e0e0e0] p-2.5 text-sm"
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="mb-2 block text-sm font-semibold text-[#666]">Date To</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full rounded-lg border-2 border-[#e0e0e0] p-2.5 text-sm"
            />
          </div>

          <button
            onClick={applyFilters}
            className="rounded-[10px] bg-[#1e7e34] px-6 py-3 font-semibold text-white hover:opacity-85"
          >
            Apply Filters
          </button>
        </div>

        {/* Table Container */}
        <div className="rounded-[15px] bg-white/95 p-6 shadow-[0_2px_10px_rgba(0,0,0,0.15)] backdrop-blur-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-[#1e7e34]">Anomaly Records</h2>
            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 rounded-lg bg-[#1e7e34] px-5 py-2.5 font-semibold text-white hover:opacity-85"
            >
              Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border-b-2 border-[#dcdcdc] bg-[#f0f5f1] p-4 text-left text-sm text-[#444]">ID</th>
                  <th className="border-b-2 border-[#dcdcdc] bg-[#f0f5f1] p-4 text-left text-sm text-[#444]">
                    Date & Time
                  </th>
                  <th className="border-b-2 border-[#dcdcdc] bg-[#f0f5f1] p-4 text-left text-sm text-[#444]">
                    Severity
                  </th>
                  <th className="border-b-2 border-[#dcdcdc] bg-[#f0f5f1] p-4 text-left text-sm text-[#444]">
                    Temperature
                  </th>
                  <th className="border-b-2 border-[#dcdcdc] bg-[#f0f5f1] p-4 text-left text-sm text-[#444]">
                    Humidity
                  </th>
                  <th className="border-b-2 border-[#dcdcdc] bg-[#f0f5f1] p-4 text-left text-sm text-[#444]">Power</th>
                  <th className="border-b-2 border-[#dcdcdc] bg-[#f0f5f1] p-4 text-left text-sm text-[#444]">
                    Error Ratio
                  </th>
                  <th className="border-b-2 border-[#dcdcdc] bg-[#f0f5f1] p-4 text-left text-sm text-[#444]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {anomalies.map((a) => (
                  <tr key={a.id} className="hover:bg-[#f4f9f4]">
                    <td className="border-b border-[#f0f0f0] p-4 text-sm">#{a.id}</td>
                    <td className="border-b border-[#f0f0f0] p-4 text-sm">{a.detected_at}</td>
                    <td className="border-b border-[#f0f0f0] p-4 text-sm">
                      <span
                        className={`inline-block rounded-[20px] px-3 py-1 text-xs font-semibold uppercase ${getSeverityClass(a.severity)}`}
                      >
                        {a.severity}
                      </span>
                    </td>
                    <td className="border-b border-[#f0f0f0] p-4 text-sm">{a.temperature}°C</td>
                    <td className="border-b border-[#f0f0f0] p-4 text-sm">{a.humidity}%</td>
                    <td className="border-b border-[#f0f0f0] p-4 text-sm">{a.power} kW</td>
                    <td className="border-b border-[#f0f0f0] p-4 text-sm">{a.error_ratio}×</td>
                    <td className="border-b border-[#f0f0f0] p-4 text-sm">
                      <button
                        onClick={() => showDetails(a.id)}
                        className="rounded-md bg-[#1e7e34] px-3 py-1.5 text-xs text-white hover:opacity-85"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-center gap-2.5">
            <button className="rounded-md border-2 border-[#e0e0e0] bg-white px-4 py-2 hover:border-[#1e7e34] hover:text-[#1e7e34]">
              ← Previous
            </button>
            <button className="rounded-md border-2 border-[#1e7e34] bg-[#1e7e34] px-4 py-2 text-white">1</button>
            <button className="rounded-md border-2 border-[#e0e0e0] bg-white px-4 py-2 hover:border-[#1e7e34] hover:text-[#1e7e34]">
              2
            </button>
            <button className="rounded-md border-2 border-[#e0e0e0] bg-white px-4 py-2 hover:border-[#1e7e34] hover:text-[#1e7e34]">
              3
            </button>
            <button className="rounded-md border-2 border-[#e0e0e0] bg-white px-4 py-2 hover:border-[#1e7e34] hover:text-[#1e7e34]">
              Next →
            </button>
          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && selectedAnomaly && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50"
          onClick={() => setShowModal(false)}
        >
          <div
            className="max-h-[80vh] w-[90%] max-w-[600px] overflow-y-auto rounded-[15px] bg-white/98 p-8 backdrop-blur-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#1e7e34]">Anomaly Details</h2>
              <span
                className="cursor-pointer text-[28px] text-[#666] hover:text-[#333]"
                onClick={() => setShowModal(false)}
              >
                &times;
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between border-b border-[#f0f0f0] py-3">
                <span className="font-semibold text-[#666]">ID:</span>
                <span className="text-[#333]">#{selectedAnomaly.id}</span>
              </div>
              <div className="flex justify-between border-b border-[#f0f0f0] py-3">
                <span className="font-semibold text-[#666]">Date & Time:</span>
                <span className="text-[#333]">{selectedAnomaly.detected_at}</span>
              </div>
              <div className="flex justify-between border-b border-[#f0f0f0] py-3">
                <span className="font-semibold text-[#666]">Severity:</span>
                <span
                  className={`inline-block rounded-[20px] px-3 py-1 text-xs font-semibold uppercase ${getSeverityClass(selectedAnomaly.severity)}`}
                >
                  {selectedAnomaly.severity}
                </span>
              </div>
              <div className="flex justify-between border-b border-[#f0f0f0] py-3">
                <span className="font-semibold text-[#666]">Temperature:</span>
                <span className="text-[#333]">{selectedAnomaly.temperature}°C</span>
              </div>
              <div className="flex justify-between border-b border-[#f0f0f0] py-3">
                <span className="font-semibold text-[#666]">Humidity:</span>
                <span className="text-[#333]">{selectedAnomaly.humidity}%</span>
              </div>
              <div className="flex justify-between border-b border-[#f0f0f0] py-3">
                <span className="font-semibold text-[#666]">Power Output:</span>
                <span className="text-[#333]">{selectedAnomaly.power} kW</span>
              </div>
              <div className="flex justify-between border-b border-[#f0f0f0] py-3">
                <span className="font-semibold text-[#666]">Error Ratio:</span>
                <span className="text-[#333]">{selectedAnomaly.error_ratio}×</span>
              </div>
              <div className="flex justify-between border-b border-[#f0f0f0] py-3">
                <span className="font-semibold text-[#666]">Description:</span>
                <span className="text-[#333]">{selectedAnomaly.description}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <link href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css" rel="stylesheet" />
    </div>
  )
}
