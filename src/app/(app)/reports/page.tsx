'use client';

import { transactions, Transaction } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export default function ReportsPage() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const handleDownloadCsv = () => {
    const headers = ['ID', 'Type', 'Date', 'Amount', 'Category', 'Description'];
    const csvRows = [
      headers.join(','),
      ...transactions.map((row: Transaction) => {
        const values = [
          row.id,
          row.type,
          row.date,
          row.amount,
          `"${row.category.replace(/"/g, '""')}"`,
          `"${row.description.replace(/"/g, '""')}"`
        ];
        return values.join(',');
      })
    ];
    
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "bizboard_reports.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">
            A complete log of all your financial activities.
          </p>
        </div>
        <Button onClick={handleDownloadCsv}>
          <Download className="mr-2 h-4 w-4" />
          Download CSV
        </Button>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>All Transactions</CardTitle>
          <CardDescription>
            Browse through your entire transaction history.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((t) => (
                <TableRow key={t.id}>
                  <TableCell>
                    <div className="font-medium">{t.description}</div>
                  </TableCell>
                  <TableCell>{t.category}</TableCell>
                  <TableCell>{t.date}</TableCell>
                  <TableCell>
                    <Badge variant={t.type === 'revenue' ? 'secondary' : 'outline'}>
                      {t.type}
                    </Badge>
                  </TableCell>
                  <TableCell className={`text-right font-medium ${t.type === 'revenue' ? 'text-green-600' : 'text-red-600'}`}>
                    {t.type === 'revenue' ? '+' : '-'} {formatCurrency(t.amount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
