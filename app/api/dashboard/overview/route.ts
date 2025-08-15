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

    // Get user profile
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single()

    if (profileError) {
      return NextResponse.json({ error: profileError.message }, { status: 500 })
    }

    // Get recent bookings (last 5)
    const { data: recentBookings, error: bookingsError } = await supabase
      .from("bookings")
      .select(`
        *,
        car:cars(*),
        stay:stays(*),
        service:services(*)
      `)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5)

    // Get booking statistics
    const { data: bookingStats, error: statsError } = await supabase
      .from("bookings")
      .select("status, booking_type")
      .eq("user_id", user.id)

    if (bookingsError || statsError) {
      const error = bookingsError || statsError
      return NextResponse.json({ error: error?.message }, { status: 500 })
    }

    // Calculate stats
    const totalBookings = bookingStats?.length || 0
    const activeBookings = bookingStats?.filter((b) => b.status === "confirmed").length || 0
    const completedBookings = bookingStats?.filter((b) => b.status === "completed").length || 0

    return NextResponse.json({
      profile,
      recentBookings: recentBookings || [],
      stats: {
        totalBookings,
        activeBookings,
        completedBookings,
      },
    })
  } catch (error) {
    console.error("Dashboard overview API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
