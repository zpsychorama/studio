import { UserProfileForm } from "@/components/settings/user-profile-form"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </header>
      <Separator />
      <div className="space-y-8">
        <UserProfileForm />
      </div>
    </div>
  )
}
