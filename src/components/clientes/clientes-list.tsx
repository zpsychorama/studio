'use client';

import { Client } from '@/lib/data';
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
import { Download, Search, CheckCircle, XCircle, Clock, Edit } from 'lucide-react';
import { Input } from '../ui/input';

export function ClientesList({ clients }: { clients: Client[] }) {

  const getStatusVariant = (status: Client['status']) => {
    switch (status) {
      case 'activo': return 'secondary';
      case 'inactivo': return 'destructive';
      case 'potencial': return 'outline';
      default: return 'default';
    }
  }

  const getStatusIcon = (status: Client['status']) => {
    switch(status) {
        case 'activo': return <CheckCircle className="mr-2 h-4 w-4 text-green-500" />;
        case 'inactivo': return <XCircle className="mr-2 h-4 w-4 text-red-500" />;
        case 'potencial': return <Clock className="mr-2 h-4 w-4 text-yellow-500" />;
        default: return null;
    }
  }
  
  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <CardTitle>Lista de Clientes</CardTitle>
                    <CardDescription>
                        Un registro detallado de todos tus clientes.
                    </CardDescription>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-grow sm:flex-grow-0">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                        type="search"
                        placeholder="Buscar cliente..."
                        className="w-full rounded-lg bg-background pl-8"
                        />
                    </div>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Descargar
                    </Button>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nro.</TableHead>
                <TableHead>Nombre Cliente</TableHead>
                <TableHead>Industria</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>País</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Cargo</TableHead>
                <TableHead>Partner</TableHead>
                <TableHead className="text-right">Usuarios Web</TableHead>
                <TableHead className="text-right">Usuarios Contratados</TableHead>
                <TableHead className="text-center">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.nro}>
                  <TableCell>{client.nro}</TableCell>
                  <TableCell className='font-medium'>{client.nombreCliente}</TableCell>
                  <TableCell>{client.industria}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(client.status)} className="capitalize flex items-center w-fit">
                        {getStatusIcon(client.status)}
                        {client.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{client.pais}</TableCell>
                  <TableCell>{client.contacto.nombre}</TableCell>
                  <TableCell>{client.contacto.cargo}</TableCell>
                  <TableCell>{client.partner}</TableCell>
                  <TableCell className="text-right">{client.usuariosWeb}</TableCell>
                  <TableCell className="text-right">{client.usuariosContratados}</TableCell>
                   <TableCell className="text-center">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Editar Cliente</span>
                    </Button>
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
