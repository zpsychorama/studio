import { SettingsSidebar } from "@/components/settings/settings-sidebar";
import { SecuritySettingsForm } from "@/components/settings/security-settings-form";

export default function SecurityPage() {
  return (
    <div className="space-y-6">
       <header>
        <h1 className="text-3xl font-bold tracking-tight">Seguridad</h1>
        <p className="text-muted-foreground">
          Gestiona la configuración de seguridad de tu cuenta.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <aside className="md:col-span-1">
          <SettingsSidebar />
        </aside>
        <main className="md:col-span-3">
          <SecuritySettingsForm />
        </main>
      </div>
    </div>
  );
}
