import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileCheck, AlertTriangle, CheckCircle, Upload } from "lucide-react"
import Link from "next/link"

interface Profile {
  id: string
  is_verified: boolean
  driver_license_verified: boolean
}

interface VerificationStatusProps {
  profile: Profile
}

export function VerificationStatus({ profile }: VerificationStatusProps) {
  const isFullyVerified = profile.is_verified && profile.driver_license_verified

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center">
          <FileCheck className="h-5 w-5 mr-2" />
          Verification Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isFullyVerified ? (
          <div className="flex items-center space-x-2 text-green-400">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">Fully Verified</span>
          </div>
        ) : (
          <div className="flex items-center space-x-2 text-yellow-400">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-medium">Verification Needed</span>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Identity Verification</span>
            <Badge
              className={
                profile.is_verified
                  ? "bg-green-500/20 text-green-400 border-green-500/50"
                  : "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
              }
            >
              {profile.is_verified ? "Verified" : "Pending"}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">Driver's License</span>
            <Badge
              className={
                profile.driver_license_verified
                  ? "bg-green-500/20 text-green-400 border-green-500/50"
                  : "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
              }
            >
              {profile.driver_license_verified ? "Verified" : "Pending"}
            </Badge>
          </div>
        </div>

        {!isFullyVerified && (
          <>
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
              <p className="text-sm text-yellow-400">
                {!profile.driver_license_verified
                  ? "Upload your driver's license to rent cars without drivers"
                  : "Complete verification to unlock all features"}
              </p>
            </div>

            <Button asChild className="w-full bg-primary hover:bg-primary/90 rounded-full">
              <Link href="/verification">
                <Upload className="h-4 w-4 mr-2" />
                Complete Verification
              </Link>
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  )
}
