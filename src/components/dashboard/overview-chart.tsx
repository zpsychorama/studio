'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { transactions } from '@/lib/data';

const monthlyData = transactions.reduce((acc, t) => {
  const month = new Date(t.date).toLocaleString('es-ES', { month: 'short' });
  if (!acc[month]) {
    acc[month] = { name: month, revenue: 0, expense: 0 };
  }
  if (t.type === 'revenue') {
    acc[month].revenue += t.amount;
  } else {
    acc[month].expense += t.amount;
  }
  return acc;
}, {} as Record<string, { name: string; revenue: number; expense: number }>);

const chartData = Object.values(monthlyData).reverse();

export function OverviewChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumen Financiero</CardTitle>
        <CardDescription>Ingresos mensuales vs. gastos.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData}>
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
              cursor={{ fill: 'hsl(var(--muted))' }}
              formatter={(value, name) => {
                const currency = new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                }).format(value as number);
                if (name === 'revenue') return [currency, 'Ingresos'];
                if (name === 'expense') return [currency, 'Gastos'];
                return [currency, name];
              }}
            />
            <Bar dataKey="revenue" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} name="revenue" />
            <Bar dataKey="expense" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} name="expense" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
