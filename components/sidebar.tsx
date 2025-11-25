"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import Image from "next/image"

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/login")
  }

  const navItems = [
    { icon: "ri-dashboard-3-line", label: "Dashboard", href: "/dashboard" },
    { icon: "ri-file-list-3-line", label: "Anomaly History", href: "/anomalies" },
  ]

  return (
    <>
      <div className="fixed left-0 top-0 flex h-screen w-[250px] flex-col bg-gradient-to-br from-[#4fe68a] via-[#28a745] to-[#1e7e34] p-5 text-white">
        <div className="mb-2.5 text-center">
          <Image
            src="/solarguard-logo-with-solar-panel-and-green-theme.jpg"
            alt="SolarGuard Logo"
            width={200}
            height={170}
            className="mx-auto"
          />
        </div>

        <nav className="mt-5 space-y-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-4 rounded-[10px] px-4 py-3 transition-all ${
                  isActive ? "bg-white/20" : "hover:bg-white/20"
                }`}
              >
                <i className={`${item.icon} text-[22px] w-[30px] text-center`}></i>
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="absolute bottom-5 left-5 right-5 flex items-center justify-center gap-2 rounded-[10px] bg-white/20 px-3 py-3 text-sm transition-all hover:bg-white/30"
        >
          <i className="ri-logout-box-r-line text-lg"></i>
          <span>Logout</span>
        </button>
      </div>

      <link href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css" rel="stylesheet" />
    </>
  )
}
