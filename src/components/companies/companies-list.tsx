'use client';

import { useState, useEffect } from 'react';
import { addDays, format, isToday } from 'date-fns';
import { es } from 'date-fns/locale';
import type { DateRange } from 'react-day-picker';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, Label as RechartsLabel } from 'recharts';
import { Company, Order, Module, availableModules, getOrdersByDateRange, orders } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Users, PackageX, Calendar as CalendarIcon, LineChart, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const userChartConfig = {
  users: { label: 'Usuarios', color: 'hsl(var(--chart-1))' },
} satisfies ChartConfig;

const orderStatusChartConfig: ChartConfig = {
  pending: { label: 'Pendiente', color: 'hsl(var(--chart-3))' },
  shipped: { label: 'Enviado', color: 'hsl(var(--chart-4))' },
  delivered: { label: 'Entregado', color: 'hsl(var(--chart-2))' },
};

export function CompaniesList({ companies: initialCompanies, orders: initialOrders }: { companies: Company[]; orders: Order[] }) {
  const [companies, setCompanies] = useState<Company[]>(initialCompanies);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(initialCompanies[0] || null);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [isChartOpen, setIsChartOpen] = useState(true);
  const [chartType, setChartType] = useState<'users' | 'orders'>('users');

  useEffect(() => {
    setDateRange({
      from: addDays(new Date(), -7),
      to: new Date(),
    });
  }, []);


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

  const filteredOrders = selectedCompany && dateRange?.from && dateRange?.to 
    ? getOrdersByDateRange(selectedCompany.id, dateRange.from, dateRange.to)
    : [];

  const companiesWithNoOrdersToday = companies.filter(
    (c) => orders.filter((o) => o.companyId === c.id && isToday(o.date)).length === 0
  ).length;

  const totalUsers = companies.reduce((acc, c) => acc + c.userCount, 0);

  const userChartData = companies.map(company => ({
    name: company.name.split(' ')[0],
    users: company.userCount,
    fill: 'var(--color-users)',
  }));
  
  const orderStatusData = (filteredOrders || []).reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {} as Record<Order['status'], number>);

  const orderStatusChartData = Object.entries(orderStatusData).map(([status, count]) => ({
    status,
    count,
    fill: `var(--color-${status})`,
  }));

  const totalOrders = orderStatusChartData.reduce((acc, curr) => acc + curr.count, 0);


  return (
    <div className='space-y-6'>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Empresas Activas</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{companies.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Usuarios Totales</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Empresas sin Pedidos Hoy</CardTitle>
            <PackageX className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{companiesWithNoOrdersToday}</div>
          </CardContent>
        </Card>
      </div>

      <Collapsible open={isChartOpen} onOpenChange={setIsChartOpen}>
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div className="space-y-1.5">
              <CardTitle>Visualizaciones</CardTitle>
              <CardDescription>
                {chartType === 'users' ? 'Distribución de usuarios por empresa.' : 'Estado de los pedidos para la empresa seleccionada.'}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
               <Select value={chartType} onValueChange={(value: 'users' | 'orders') => setChartType(value)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Seleccionar gráfico" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="users">Distribución de Usuarios</SelectItem>
                  <SelectItem value="orders">Estado de Pedidos</SelectItem>
                </SelectContent>
              </Select>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm">
                  <LineChart className="h-4 w-4" />
                  <span className="sr-only">Toggle chart</span>
                </Button>
              </CollapsibleTrigger>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent>
              {chartType === 'users' ? (
                <ChartContainer config={userChartConfig} className="min-h-[250px] w-full">
                  <AreaChart accessibilityLayer data={userChartData} margin={{ left: 12, right: 12 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <ChartTooltip 
                        cursor={false}
                        content={<ChartTooltipContent indicator="dot" />} 
                    />
                    <Area dataKey="users" type="natural" fill="var(--color-users)" fillOpacity={0.4} stroke="var(--color-users)" />
                  </AreaChart>
                </ChartContainer>
              ) : (
                 <ChartContainer config={orderStatusChartConfig} className="min-h-[250px] w-full aspect-square">
                  <PieChart accessibilityLayer>
                    <ChartTooltip content={<ChartTooltipContent nameKey="status" hideLabel />} />
                    <Pie data={orderStatusChartData} dataKey="count" nameKey="status" innerRadius={60} outerRadius={100} >
                       <RechartsLabel
                          value={totalOrders}
                          position="center"
                          className="fill-foreground text-3xl font-bold"
                        />
                       {orderStatusChartData.map((entry) => (
                        <Cell key={`cell-${entry.status}`} fill={entry.fill} />
                      ))}
                    </Pie>
                     <ChartLegend
                        content={<ChartLegendContent nameKey="status" />}
                        className="-mt-4"
                    />
                  </PieChart>
                </ChartContainer>
              )}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Empresas</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[40vh]">
                <div className="flex flex-col space-y-4 pr-4">
                  {companies.map((company) => (
                    <Card 
                      key={company.id}
                      className={cn(
                          "cursor-pointer hover:bg-muted/50 transition-colors",
                          selectedCompany?.id === company.id && "border-primary bg-muted/50"
                      )}
                      onClick={() => setSelectedCompany(company)}
                    >
                      <CardContent className="p-4">
                          <h3 className="font-semibold">{company.name}</h3>
                          <div className="flex items-center text-sm text-muted-foreground mt-2">
                              <Users className="size-4 mr-2" />
                              <span>{company.userCount} / {company.userLimit} Usuarios</span>
                          </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {selectedCompany ? (
            <div className='space-y-6'>
              <Card>
                <CardHeader>
                  <CardTitle>{selectedCompany.name} - Configuración</CardTitle>
                  <CardDescription>Ajusta el límite de usuarios y los módulos activos.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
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
                  <div className='flex justify-between items-start'>
                    <div>
                      <CardTitle>Pedidos</CardTitle>
                      <CardDescription>
                        Visualiza los pedidos de la empresa en un rango de fechas.
                      </CardDescription>
                    </div>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          id="date"
                          variant={"outline"}
                          className={cn(
                            "w-[260px] justify-start text-left font-normal",
                            !dateRange && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dateRange?.from ? (
                            dateRange.to ? (
                              <>
                                {format(dateRange.from, "LLL dd, y")} -{" "}
                                {format(dateRange.to, "LLL dd, y")}
                              </>
                            ) : (
                              format(dateRange.from, "LLL dd, y")
                            )
                          ) : (
                            <span>Selecciona un rango</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="end">
                        <Calendar
                          initialFocus
                          mode="range"
                          defaultMonth={dateRange?.from}
                          selected={dateRange}
                          onSelect={setDateRange}
                          numberOfMonths={2}
                          locale={es}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </CardHeader>
                <CardContent>
                  {filteredOrders.length > 0 ? (
                      <Table>
                          <TableHeader>
                          <TableRow>
                              <TableHead>Producto</TableHead>
                              <TableHead>Fecha</TableHead>
                              <TableHead>Cantidad</TableHead>
                              <TableHead>Estado</TableHead>
                          </TableRow>
                          </TableHeader>
                          <TableBody>
                          {filteredOrders.map((order) => (
                              <TableRow key={order.id}>
                              <TableCell>{order.product}</TableCell>
                              <TableCell>{format(order.date, "PPP", { locale: es })}</TableCell>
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
                      <p className="text-sm text-center text-muted-foreground py-10">No hay pedidos en el rango de fechas seleccionado.</p>
                  )}
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card className="flex h-full items-center justify-center">
              <p className="text-muted-foreground">Selecciona una empresa para ver los detalles.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
