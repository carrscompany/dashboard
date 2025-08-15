"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardNavigation } from "@/components/dashboard/dashboard-navigation"
import { BookingsOverview } from "@/components/dashboard/bookings-overview"
import { ProfileCard } from "@/components/dashboard/profile-card"
import { VerificationStatus } from "@/components/dashboard/verification-status"
import CarrrsLoader from "@/components/layout/loader"

type Profile = {
  id: string
  full_name?: string
  is_verified: boolean
  driver_license_verified: boolean
  email: string
  role: string
  // add other profile fields as needed
  [key: string]: any
}

type DashboardData = {
  profile: Profile
  recentBookings?: any[]
  // add other dashboard fields as needed
  [key: string]: any
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch("/api/dashboard/overview")
        const result = await response.json()

        if (!response.ok) {
          if (response.status === 401) {
            router.push("/auth/login")
            return
          }
          throw new Error(result.error || "Failed to fetch dashboard data")
        }

        setData(result)
      } catch (err) {
        setError(
          typeof err === "object" && err !== null && "message" in err
            ? String((err as { message?: unknown }).message)
            : "An unexpected error occurred"
        )
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [router])

  if (loading) {
    return <CarrrsLoader />
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </div>
    )
  }

  if (!data) {
    return null
  }

  return (
    <div className="min-h-screen bg-black">
      <DashboardNavigation />

      <div className="w-11/12 mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {data.profile.full_name || "User"}!</h1>
          <p className="text-muted-foreground">Manage your bookings and account settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <BookingsOverview bookings={data.recentBookings || []} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <ProfileCard profile={data.profile} />
            <VerificationStatus profile={data.profile} />
          </div>
        </div>
      </div>
    </div>
  )
}
