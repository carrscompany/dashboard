"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardNavigation } from "@/components/dashboard/dashboard-navigation"
import  VerificationForm  from "@/components/dashboard/verification-form"
import CarrrsLoader from "@/components/layout/loader"

export default function VerificationPage() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/dashboard/verification")
        const data = await response.json()

        if (!response.ok) {
          if (response.status === 401) {
            router.push("/auth/login")
            return
          }
          throw new Error(data.error || "Failed to fetch profile")
        }

        setProfile(data.profile)
      } catch (err) {
        setError(
          typeof err === "object" && err !== null && "message" in err
            ? String((err as { message?: unknown }).message)
            : "An unknown error occurred"
        )
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [router])

  if (loading) {
    return <CarrrsLoader />
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black">
        <DashboardNavigation />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="text-red-500">Error: {error}</div>
        </div>
      </div>
    )
  }

  if (!profile) {
    return null
  }

  return (
    <div className="min-h-screen bg-black">
      <DashboardNavigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Verification</h1>
          <p className="text-muted-foreground">Upload your documents to unlock all features</p>
        </div>

        <VerificationForm profile={profile} />
      </div>
    </div>
  )
}
