"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      })

      if (response.ok) {
        router.push("/dashboard")
      } else {
        setError(true)
        setTimeout(() => setError(false), 3000)
      }
    } catch (err) {
      setError(true)
      setTimeout(() => setError(false), 3000)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#3bd46f] via-[#1e7e34] to-[#0d5e24]">
      <div className="w-full max-w-md animate-[slideIn_0.5s_ease-out] rounded-[20px] bg-white p-10 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
        <div className="mb-8 text-center">
          <div className="mb-3">
            <Image
              src="/solarguard-logo-with-solar-panel-and-green-theme.jpg"
              alt="SolarGuard Logo"
              width={170}
              height={130}
              className="mx-auto"
            />
          </div>
          <h1 className="mb-1 text-[28px] font-bold text-[#1e7e34]">Welcome!</h1>
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-[#fee] p-3 text-center text-sm text-[#c33]">
            Invalid username or password
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="username" className="mb-2 block text-sm font-semibold text-[#333]">
              Username
            </label>
            <input
              type="text"
              id="username"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full rounded-[10px] border-2 border-[#e0e0e0] px-4 py-3 text-sm transition-all focus:border-[#1e7e34] focus:shadow-[0_0_0_3px_rgba(30,126,52,0.1)] focus:outline-none"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-[#333]">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-[10px] border-2 border-[#e0e0e0] px-4 py-3 text-sm transition-all focus:border-[#1e7e34] focus:shadow-[0_0_0_3px_rgba(30,126,52,0.1)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-[10px] bg-gradient-to-br from-[#4fe68a] via-[#28a745] to-[#1e7e34] px-4 py-3.5 text-base font-semibold text-white transition-transform hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(30,126,52,0.4)]"
          >
            <i className="ri-login-box-line text-xl"></i> Sign In
          </button>
        </form>
      </div>

      <link href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css" rel="stylesheet" />
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
