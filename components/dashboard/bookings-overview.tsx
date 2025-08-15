import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Car } from "lucide-react"
import Link from "next/link"

interface Booking {
  id: string
  booking_type: string
  start_date: string
  end_date: string
  total_amount: number
  status: string
  payment_status: string
  car?: any
  stay?: any
  service?: any
  created_at: string
}

interface BookingsOverviewProps {
  bookings: Booking[]
}

export function BookingsOverview({ bookings }: BookingsOverviewProps) {
  const getBookingTitle = (booking: Booking) => {
    if (booking.car) return booking.car.title
    if (booking.stay) return booking.stay.title
    if (booking.service) return booking.service.title
    return "Unknown Booking"
  }

  const getBookingImage = (booking: Booking) => {
    if (booking.car) return booking.car.images?.[0]
    if (booking.stay) return booking.stay.images?.[0]
    if (booking.service) return booking.service.images?.[0]
    return "/placeholder.svg"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/20 text-green-400 border-green-500/50"
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
      case "cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/50"
      case "completed":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50"
      default:
        return "bg-secondary text-secondary-foreground border-border"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Bookings</CardTitle>
        <Button asChild variant="outline" className="border-border rounded-full bg-transparent">
          <Link href="/bookings">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        {bookings.length === 0 ? (
          <div className="text-center py-8">
            <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No bookings yet</h3>
            <p className="text-muted-foreground mb-4">Start exploring cars, stays, and services</p>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
              <Link href="https://carrrs.company">Browse Now</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="flex items-center space-x-4 p-4 bg-secondary/20 rounded-lg">
                <img
                  src={getBookingImage(booking) || "/placeholder.svg"}
                  alt={getBookingTitle(booking)}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold truncate">{getBookingTitle(booking)}</h4>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <Calendar className="h-3 w-3 mr-1" />
                    {booking.start_date} - {booking.end_date}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-medium">₦{booking.total_amount.toLocaleString()}</span>
                    <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
