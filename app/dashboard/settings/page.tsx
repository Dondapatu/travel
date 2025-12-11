import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default async function SettingsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Safely extract full name and ensure it's always a string
  const fullName = (user.user_metadata?.full_name as string | undefined) ?? ""

  // Generate initials
  let userInitials = "U"
  if (fullName.trim()) {
    const parts = fullName.trim().split(/\s+/)
    if (parts.length >= 2) {
      userInitials = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    } else {
      userInitials = parts[0][0].toUpperCase()
    }
  } else if (user.email) {
    userInitials = user.email[0].toUpperCase()
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Profile Settings</CardTitle>
          <CardDescription>Manage your account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Avatar & User Info */}
          <div className="flex items-center gap-6">
            <Avatar className="w-24 h-24 text-3xl">
              <AvatarImage src={user.user_metadata?.avatar_url} alt={fullName || user.email} />
              <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                {userInitials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-semibold text-card-foreground">
                {fullName || "User"}
              </h3>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                defaultValue={fullName}  // Always a string (empty if undefined)
                placeholder="Enter your full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={user.email || ""}
                disabled
                className="bg-muted cursor-not-allowed"
              />
              <p className="text-xs text-muted-foreground">
                Contact support to change your email address.
              </p>
            </div>

            <div className="pt-4">
              <Button size="lg">Save Changes</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}