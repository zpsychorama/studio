import { SettingsSidebar } from "@/components/settings/settings-sidebar";
import { UserProfileForm } from "@/components/settings/user-profile-form";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Cuenta</h1>
        <p className="text-muted-foreground">
          Gestiona la información de tu cuenta.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <aside className="md:col-span-1">
            <SettingsSidebar />
        </aside>
        <main className="md:col-span-3">
          <UserProfileForm />
        </main>
      </div>
    </div>
  );
}
