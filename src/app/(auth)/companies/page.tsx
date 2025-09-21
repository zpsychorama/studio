import { CompaniesList } from '@/components/companies/companies-list';
import { companies, orders } from '@/lib/data';

export default function CompaniesPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Empresas</h1>
        <p className="text-muted-foreground">
          Analiza y administra la información de tus empresas asociadas.
        </p>
      </header>
      <CompaniesList companies={companies} orders={orders} />
    </div>
  );
}
