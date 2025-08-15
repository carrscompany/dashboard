"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Upload, FileCheck, AlertTriangle, CheckCircle, X, Clock } from "lucide-react"
import { CldUploadWidget } from "next-cloudinary"

interface Profile {
  id: string
  is_verified: boolean
  driver_license_verified: boolean
  driver_license_front?: string
  driver_license_back?: string
}

interface VerificationFormProps {
  profile: Profile
  onProfileUpdate?: (updatedProfile: Profile) => void
}

interface VerificationFormProps {
  profile: Profile
}

export default function VerificationForm({ profile, onProfileUpdate }: VerificationFormProps) {
  const [licenseFrontUrl, setLicenseFrontUrl] = useState(profile.driver_license_front || "")
  const [licenseBackUrl, setLicenseBackUrl] = useState(profile.driver_license_back || "")
  const [uploadingFront, setUploadingFront] = useState(false)
  const [uploadingBack, setUploadingBack] = useState(false)
  const [submittingVerification, setSubmittingVerification] = useState(false)
  const [localProfile, setLocalProfile] = useState(profile)

  const handleFrontUpload = (result: any) => {
    setLicenseFrontUrl(result.info.secure_url)
  }

  const handleBackUpload = (result: any) => {
    setLicenseBackUrl(result.info.secure_url)
  }

  const handleSubmitVerification = async () => {
    if (!licenseFrontUrl || !licenseBackUrl) return

    setSubmittingVerification(true)
    try {
      const response = await fetch('/api/profile/verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          driver_license_front: licenseFrontUrl,
          driver_license_back: licenseBackUrl,
        }),
      })

      if (response.ok) {
        // Update local profile state to show submitted state
        const updatedProfile = {
          ...localProfile,
          driver_license_front: licenseFrontUrl,
          driver_license_back: licenseBackUrl,
          driver_license_verified: false // Pending verification
        }
        setLocalProfile(updatedProfile)
        
        // Call parent update if provided
        if (onProfileUpdate) {
          onProfileUpdate(updatedProfile)
        }
      } else {
        console.error('Failed to submit verification')
      }
    } catch (error) {
      console.error('Error submitting verification:', error)
    } finally {
      setSubmittingVerification(false)
    }
  }

  const removeFrontImage = () => {
    setLicenseFrontUrl("")
  }

  const removeBackImage = () => {
    setLicenseBackUrl("")
  }

  // Check if license has been submitted (has both images in profile)
  const hasSubmittedLicense = localProfile.driver_license_front && localProfile.driver_license_back
  const isLicenseVerified = localProfile.driver_license_verified

  return (
    <div className="max-w-2xl space-y-6">
      {/* Driver's License Verification */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileCheck className="h-5 w-5 mr-2" />
            Driver&apos;s License Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span>Status</span>
            <Badge
              className={
                isLicenseVerified
                  ? "bg-green-500/20 text-green-400 border-green-500/50"
                  : hasSubmittedLicense
                  ? "bg-blue-500/20 text-blue-400 border-blue-500/50"
                  : "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
              }
            >
              {isLicenseVerified ? "Verified" : hasSubmittedLicense ? "Under Review" : "Pending"}
            </Badge>
          </div>

          {/* Verified State */}
          {isLicenseVerified && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <div>
                  <h4 className="font-medium text-green-400">License Verified</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your driver&apos;s license has been verified. You can now rent cars without drivers.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Submitted but not verified */}
          {hasSubmittedLicense && !isLicenseVerified && (
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-blue-400" />
                <div>
                  <h4 className="font-medium text-blue-400">Under Review</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your driver&apos;s license has been submitted and is being reviewed by our team. 
                    You&apos;ll be notified once verification is complete.
                  </p>
                </div>
              </div>
              {/* Show submitted images */}
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label className="text-sm text-blue-400">Front (Submitted)</Label>
                  <img 
                    src={localProfile.driver_license_front} 
                    alt="License Front - Submitted"
                    className="w-full h-32 object-cover rounded-lg border border-blue-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm text-blue-400">Back (Submitted)</Label>
                  <img 
                    src={localProfile.driver_license_back} 
                    alt="License Back - Submitted"
                    className="w-full h-32 object-cover rounded-lg border border-blue-500/20"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Upload Interface - only show if not submitted */}
          {!hasSubmittedLicense && (
            <>
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-400 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-400">Driver&apos;s License Required</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Upload both front and back of your driver&apos;s license to rent cars without drivers. Without verification, you can only book
                      cars that come with professional drivers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Front of License */}
              <div className="space-y-3">
                <Label>Front of Driver&apos;s License *</Label>
                {licenseFrontUrl ? (
                  <div className="relative">
                    <img
                      src={licenseFrontUrl}
                      alt="Driver&apos;s License Front"
                      className="w-full max-w-sm h-32 object-cover rounded-lg border border-border"
                    />
                    <button
                      onClick={removeFrontImage}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <CldUploadWidget
                    uploadPreset="carrrs_uploads"
                    onSuccess={handleFrontUpload}
                    onQueuesStart={() => setUploadingFront(true)}
                    onQueuesEnd={() => setUploadingFront(false)}
                  >
                    {({ open }) => (
                      <button
                        type="button"
                        onClick={() => open()}
                        disabled={uploadingFront}
                        className="w-full max-w-sm h-32 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center hover:border-primary/50 transition-colors disabled:opacity-50"
                      >
                        <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                        <span className="text-sm text-muted-foreground">
                          {uploadingFront ? "Uploading..." : "Upload Front Side"}
                        </span>
                      </button>
                    )}
                  </CldUploadWidget>
                )}
              </div>

              {/* Back of License */}
              <div className="space-y-3">
                <Label>Back of Driver&apos;s License *</Label>
                {licenseBackUrl ? (
                  <div className="relative">
                    <img
                      src={licenseBackUrl}
                      alt="Driver&apos;s License Back"
                      className="w-full max-w-sm h-32 object-cover rounded-lg border border-border"
                    />
                    <button
                      onClick={removeBackImage}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <CldUploadWidget
                    uploadPreset="carrrs_uploads"
                    onSuccess={handleBackUpload}
                    onQueuesStart={() => setUploadingBack(true)}
                    onQueuesEnd={() => setUploadingBack(false)}
                  >
                    {({ open }) => (
                      <button
                        type="button"
                        onClick={() => open()}
                        disabled={uploadingBack}
                        className="w-full max-w-sm h-32 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center hover:border-primary/50 transition-colors disabled:opacity-50"
                      >
                        <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                        <span className="text-sm text-muted-foreground">
                          {uploadingBack ? "Uploading..." : "Upload Back Side"}
                        </span>
                      </button>
                    )}
                  </CldUploadWidget>
                )}
              </div>

              {/* Submit Button */}
              {licenseFrontUrl && licenseBackUrl && (
                <Button 
                  onClick={handleSubmitVerification}
                  disabled={submittingVerification || uploadingFront || uploadingBack} 
                  className="w-full bg-green-600 hover:bg-green-700 text-white rounded-full py-3 font-semibold"
                >
                  {submittingVerification ? (
                    <>
                      <Upload className="mr-2 h-4 w-4 animate-pulse" />
                      Submitting for Verification...
                    </>
                  ) : (
                    <>
                      <FileCheck className="mr-2 h-4 w-4" />
                      Submit Driver&apos;s License for Verification
                    </>
                  )}
                </Button>
              )}

              {/* Upload Progress Indicator */}
              {(!licenseFrontUrl || !licenseBackUrl) && (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-amber-400 mb-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="font-medium">Upload Required</span>
                  </div>
                  <div className="space-y-1 text-sm text-amber-300">
                    <div className="flex items-center space-x-2">
                      <div className={`h-2 w-2 rounded-full ${licenseFrontUrl ? 'bg-green-400' : 'bg-gray-500'}`} />
                      <span>Front of license {licenseFrontUrl ? '✓' : '(pending)'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`h-2 w-2 rounded-full ${licenseBackUrl ? 'bg-green-400' : 'bg-gray-500'}`} />
                      <span>Back of license {licenseBackUrl ? '✓' : '(pending)'}</span>
                    </div>
                  </div>
                  <p className="text-xs text-amber-400 mt-2">
                    Upload both images to enable submission
                  </p>
                </div>
              )}

              <p className="text-xs text-muted-foreground">
                Please ensure both images are clear and all text is readable. Accepted formats: JPG, PNG (Max 10MB each)
              </p>
            </>
          )}
        </CardContent>
      </Card>

      {/* Identity Verification */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileCheck className="h-5 w-5 mr-2" />
            Identity Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span>Status</span>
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

          {profile.is_verified ? (
            <div className="flex items-center space-x-2 text-green-400">
              <CheckCircle className="h-5 w-5" />
              <span>Your identity has been verified</span>
            </div>
          ) : (
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <p className="text-sm text-blue-400">
                Identity verification is processed automatically when you complete your first booking. This helps us
                maintain a safe and trusted community.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
