'use client';

import { useState } from 'react';
import { Company, Order, Module, availableModules, getOrdersForToday } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/hooks/use-toast';

interface CompaniesListProps {
  companies: Company[];
  orders: Order[];
}

export function CompaniesList({ companies: initialCompanies, orders }: CompaniesListProps) {
  const [companies, setCompanies] = useState<Company[]>(initialCompanies);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(companies[0] || null);

  const handleUserLimitChange = (companyId: string, value: number[]) => {
    const newCompanies = companies.map((c) =>
      c.id === companyId ? { ...c, userLimit: value[0] } : c
    );
    setCompanies(newCompanies);
    if(selectedCompany && selectedCompany.id === companyId) {
        setSelectedCompany({...selectedCompany, userLimit: value[0]});
    }
    toast({ title: 'Límite de usuarios actualizado' });
  };
  
  const handleModuleToggle = (companyId: string, moduleId: Module) => {
    const newCompanies = companies.map((c) => {
      if (c.id === companyId) {
        const updatedModules = { ...c.modules, [moduleId]: !c.modules[moduleId] };
        return { ...c, modules: updatedModules };
      }
      return c;
    });
    setCompanies(newCompanies);
    if (selectedCompany && selectedCompany.id === companyId) {
        const updatedModules = { ...selectedCompany.modules, [moduleId]: !selectedCompany.modules[moduleId] };
        setSelectedCompany({ ...selectedCompany, modules: updatedModules });
    }
    toast({ title: 'Módulo actualizado' });
  };

  const todaysOrders = selectedCompany ? getOrdersForToday(selectedCompany.id) : [];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Lista de Empresas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col space-y-2">
              {companies.map((company) => (
                <Button
                  key={company.id}
                  variant={selectedCompany?.id === company.id ? 'secondary' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCompany(company)}
                >
                  {company.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        {selectedCompany ? (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{selectedCompany.name}</CardTitle>
                <CardDescription>Detalles y configuración de la empresa.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="user-limit" className='mb-4 block'>Límite de Usuarios: {selectedCompany.userLimit}</Label>
                  <div className='flex items-center gap-4'>
                    <span className='text-sm text-muted-foreground'>{selectedCompany.userCount}</span>
                    <Slider
                      id="user-limit"
                      min={selectedCompany.userCount}
                      max={50}
                      step={1}
                      value={[selectedCompany.userLimit]}
                      onValueChange={(value) => handleUserLimitChange(selectedCompany.id, value)}
                    />
                    <span className='text-sm text-muted-foreground'>50</span>
                  </div>
                </div>

                <div>
                  <Label className='mb-4 block'>Módulos Activos</Label>
                  <div className="grid grid-cols-2 gap-4">
                    {availableModules.map((module) => (
                      <div key={module.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${selectedCompany.id}-${module.id}`}
                          checked={selectedCompany.modules[module.id]}
                          onCheckedChange={() => handleModuleToggle(selectedCompany.id, module.id)}
                        />
                        <Label htmlFor={`${selectedCompany.id}-${module.id}`}>
                          {module.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pedidos del Día</CardTitle>
              </CardHeader>
              <CardContent>
                {todaysOrders.length > 0 ? (
                    <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead>Producto</TableHead>
                            <TableHead>Cantidad</TableHead>
                            <TableHead>Estado</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {todaysOrders.map((order) => (
                            <TableRow key={order.id}>
                            <TableCell>{order.product}</TableCell>
                            <TableCell>{order.quantity}</TableCell>
                            <TableCell>
                                <Badge variant={order.status === 'delivered' ? 'secondary' : order.status === 'shipped' ? 'outline' : 'default'}>
                                {order.status === 'pending' ? 'Pendiente' : order.status === 'shipped' ? 'Enviado' : 'Entregado'}
                                </Badge>
                            </TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                ) : (
                    <p className="text-sm text-muted-foreground">No hay pedidos para hoy.</p>
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="flex h-64 items-center justify-center">
            <p className="text-muted-foreground">Selecciona una empresa para ver los detalles.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
