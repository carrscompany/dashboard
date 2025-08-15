import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    // Get detailed booking statistics
    const { data: bookings, error: bookingsError } = await supabase.from("bookings").select("*").eq("user_id", user.id)

    if (bookingsError) {
      return NextResponse.json({ error: bookingsError.message }, { status: 500 })
    }

    const stats = {
      totalBookings: bookings?.length || 0,
      activeBookings: bookings?.filter((b) => b.status === "confirmed").length || 0,
      completedBookings: bookings?.filter((b) => b.status === "completed").length || 0,
      cancelledBookings: bookings?.filter((b) => b.status === "cancelled").length || 0,
      carBookings: bookings?.filter((b) => b.booking_type === "car").length || 0,
      serviceBookings: bookings?.filter((b) => b.booking_type === "service").length || 0,
      stayBookings: bookings?.filter((b) => b.booking_type === "stay").length || 0,
      totalSpent: bookings?.reduce((sum, booking) => sum + (booking.total_amount || 0), 0) || 0,
    }

    return NextResponse.json({ stats })
  } catch (error) {
    console.error("Dashboard stats API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
