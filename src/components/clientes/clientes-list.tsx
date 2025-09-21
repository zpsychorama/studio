'use client';

import { useState } from 'react';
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, Search, CheckCircle, XCircle, Clock, Edit, Save, X, Trash2 } from 'lucide-react';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';

export function ClientesList({ clients: initialClients }: { clients: Client[] }) {
  const [clients, setClients] = useState(initialClients);
  const [editingClientId, setEditingClientId] = useState<string | null>(null);
  const [editedData, setEditedData] = useState<Partial<Client>>({});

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

  const handleEdit = (client: Client) => {
    setEditingClientId(client.id);
    setEditedData(client);
  };

  const handleCancel = () => {
    setEditingClientId(null);
    setEditedData({});
  };

  const handleSave = (clientId: string) => {
    const updatedClients = clients.map(c => 
      c.id === clientId ? { ...c, ...editedData } as Client : c
    );
    setClients(updatedClients);
    setEditingClientId(null);
    setEditedData({});
  };
  
  const handleDelete = (clientId: string) => {
    const updatedClients = clients.filter(c => c.id !== clientId);
    setClients(updatedClients);
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name.startsWith('contacto.')) {
        const contactField = name.split('.')[1];
        setEditedData(prev => ({
            ...prev,
            contacto: { ...prev.contacto!, [contactField]: value }
        }));
    } else {
        setEditedData(prev => ({ ...prev, [name]: value }));
    }
  };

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
            <ScrollArea className="h-[60vh]">
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Nro.</TableHead>
                        <TableHead>Nombre Cliente</TableHead>
                        <TableHead>Industria</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>País</TableHead>
                        <TableHead>Usuario</TableHead>
                        <TableHead>Cargo</TableHead>
                        <TableHead>Contraseña</TableHead>
                        <TableHead>Partner</TableHead>
                        <TableHead className="text-right">Usuarios Web</TableHead>
                        <TableHead className="text-right">Usuarios Contratados</TableHead>
                        <TableHead className="text-center">Acciones</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {clients.map((client) => (
                        <TableRow key={client.id}>
                            {editingClientId === client.id ? (
                                <>
                                    <TableCell>{client.nro}</TableCell>
                                    <TableCell>
                                        <Input name="nombreCliente" value={editedData.nombreCliente || ''} onChange={handleInputChange} className="h-8"/>
                                    </TableCell>
                                    <TableCell>
                                        <Input name="industria" value={editedData.industria || ''} onChange={handleInputChange} className="h-8"/>
                                    </TableCell>
                                    <TableCell>{/* El estado no se edita directamente en la tabla */}</TableCell>
                                    <TableCell>
                                        <Input name="pais" value={editedData.pais || ''} onChange={handleInputChange} className="h-8"/>
                                    </TableCell>
                                    <TableCell>
                                        <Input name="contacto.usuario" value={editedData.contacto?.usuario || ''} onChange={handleInputChange} className="h-8"/>
                                    </TableCell>
                                    <TableCell>
                                        <Input name="contacto.cargo" value={editedData.contacto?.cargo || ''} onChange={handleInputChange} className="h-8"/>
                                    </TableCell>
                                    <TableCell>
                                        <Input name="contacto.contrasena" value={editedData.contacto?.contrasena || ''} onChange={handleInputChange} className="h-8"/>
                                    </TableCell>
                                    <TableCell>
                                        <Input name="partner" value={editedData.partner || ''} onChange={handleInputChange} className="h-8"/>
                                    </TableCell>
                                    <TableCell>
                                        <Input name="usuariosWeb" type="number" value={editedData.usuariosWeb || ''} onChange={handleInputChange} className="h-8 text-right"/>
                                    </TableCell>
                                    <TableCell>
                                        <Input name="usuariosContratados" type="number" value={editedData.usuariosContratados || ''} onChange={handleInputChange} className="h-8 text-right"/>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className='flex gap-1 justify-center'>
                                            <Button variant="ghost" size="icon" onClick={() => handleSave(client.id)}>
                                                <Save className="h-4 w-4 text-green-500" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={handleCancel}>
                                                <X className="h-4 w-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </>
                            ) : (
                                <>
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
                                    <TableCell>{client.contacto.usuario}</TableCell>
                                    <TableCell>{client.contacto.cargo}</TableCell>
                                    <TableCell>{client.contacto.contrasena}</TableCell>
                                    <TableCell>{client.partner}</TableCell>
                                    <TableCell className="text-right">{client.usuariosWeb}</TableCell>
                                    <TableCell className="text-right">{client.usuariosContratados}</TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex items-center justify-center">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(client)}>
                                                <Edit className="h-4 w-4" />
                                                <span className="sr-only">Editar Cliente</span>
                                            </Button>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                        <span className="sr-only">Eliminar Cliente</span>
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                    <AlertDialogTitle>¿Estás absolutamente seguro?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        Esta acción no se puede deshacer. Esto eliminará permanentemente
                                                        el cliente y borrará sus datos de nuestros servidores.
                                                    </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDelete(client.id)}>Continuar</AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </TableCell>
                                </>
                            )}
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
