"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Car } from "lucide-react"

interface Booking {
  id: string
  booking_type: string
  start_date: string
  end_date: string
  total_amount: number
  status: string
  payment_status: string
  guest_count: number
  special_requests?: string
  car?: any
  stay?: any
  service?: any
  created_at: string
}

interface BookingsListProps {
  bookings: Booking[]
}

export function BookingsList({ bookings }: BookingsListProps) {
  const [selectedTab, setSelectedTab] = useState("all")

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

  const filterBookings = (status: string) => {
    if (status === "all") return bookings
    return bookings.filter((booking) => booking.status === status)
  }

  const filteredBookings = filterBookings(selectedTab)

  return (
    <div className="space-y-6">
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="bg-secondary">
          <TabsTrigger value="all">All Bookings</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="space-y-4">
          {filteredBookings.length === 0 ? (
            <Card className="bg-card border-border">
              <CardContent className="text-center py-8">
                <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No bookings found</h3>
                <p className="text-muted-foreground">No bookings match the selected filter</p>
              </CardContent>
            </Card>
          ) : (
            filteredBookings.map((booking) => (
              <Card key={booking.id} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
                    <img
                      src={getBookingImage(booking) || "/placeholder.svg"}
                      alt={getBookingTitle(booking)}
                      className="w-full md:w-32 h-32 object-cover rounded-lg"
                    />

                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold">{getBookingTitle(booking)}</h3>
                          <p className="text-sm text-muted-foreground capitalize">{booking.booking_type} Booking</p>
                        </div>
                        <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center text-muted-foreground">
                          <Calendar className="h-4 w-4 mr-2" />
                          {booking.start_date} - {booking.end_date}
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Car className="h-4 w-4 mr-2" />
                          {booking.guest_count} {booking.guest_count === 1 ? "person" : "people"}
                        </div>
                      </div>

                      {booking.special_requests && (
                        <div className="text-sm">
                          <span className="font-medium">Special Requests: </span>
                          <span className="text-muted-foreground">{booking.special_requests}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2">
                        <div>
                          <span className="text-2xl font-bold">₦{booking.total_amount.toLocaleString()}</span>
                          <span className="text-sm text-muted-foreground ml-2">Payment: {booking.payment_status}</span>
                        </div>

                        <div className="flex space-x-2">
                          {booking.status === "confirmed" && (
                            <Button size="sm" className="bg-primary hover:bg-primary/90 rounded-full">
                              Contact Host
                            </Button>
                          )}
                          {booking.status === "pending" && (
                            <Button size="sm" variant="outline" className="border-border rounded-full bg-transparent">
                              Cancel Booking
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
