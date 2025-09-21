import { ClientesList } from '@/components/clientes/clientes-list';
import { clients } from '@/lib/data';

export default function ClientesPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Clientes</h1>
        <p className="text-muted-foreground">
          Visualiza, busca y gestiona la información de tus clientes.
        </p>
      </header>
      <ClientesList clients={clients} />
    </div>
  );
}
