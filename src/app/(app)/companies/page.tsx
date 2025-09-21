import { CompaniesList } from '@/components/companies/companies-list';
import { companies, orders } from '@/lib/data';

export default function CompaniesPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Empresas</h1>
        <p className="text-muted-foreground">
          Gestiona tus empresas, sus pedidos y configuraciones.
        </p>
      </header>
      <CompaniesList companies={companies} orders={orders} />
    </div>
  );
}
