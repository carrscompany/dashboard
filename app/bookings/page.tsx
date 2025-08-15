"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardNavigation } from "@/components/dashboard/dashboard-navigation"
import { BookingsList } from "@/components/dashboard/bookings-list"
import CarrrsLoader from "@/components/layout/loader"

export default function BookingsPage() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("/api/dashboard/bookings")
        const data = await response.json()

        if (!response.ok) {
          if (response.status === 401) {
            router.push("/auth/login")
            return
          }
          throw new Error(data.error || "Failed to fetch bookings")
        }

        setBookings(data.bookings || [])
      } catch (err) {
        setError(
          typeof err === "object" && err !== null && "message" in err
            ? (err as { message: string }).message
            : "An unknown error occurred"
        )
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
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

  return (
    <div className="min-h-screen bg-black">
      <DashboardNavigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground">View and manage all your bookings</p>
        </div>

        <BookingsList bookings={bookings} />
      </div>
    </div>
  )
}
