import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Phone, Edit } from "lucide-react"
import Link from "next/link"

interface Profile {
  id: string
  email: string
  role: string
  full_name?: string
  phone?: string
  avatar_url?: string
  is_verified: boolean
  driver_license_verified: boolean
}

interface ProfileCardProps {
  profile: Profile
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Profile</CardTitle>
        <Button asChild size="sm" variant="outline" className="border-border rounded-full bg-transparent">
          <Link href="/profile">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url || "/placeholder.svg"}
                alt={profile.full_name || "User"}
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <User className="h-8 w-8 text-primary" />
            )}
          </div>
          <div>
            <h3 className="font-semibold">{profile.full_name || "User"}</h3>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="border-border">
                {profile.role}
              </Badge>
              {profile.is_verified && (
                <Badge className="bg-green-500/20 text-green-400 border-green-500/50">Verified</Badge>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center text-sm text-muted-foreground">
            <Mail className="h-4 w-4 mr-2" />
            {profile.email}
          </div>
          {profile.phone && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Phone className="h-4 w-4 mr-2" />
              {profile.phone}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
