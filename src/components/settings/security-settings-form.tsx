"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Laptop, Smartphone, Tablet } from "lucide-react"

export function SecuritySettingsForm() {

    const sessions = [
        {
            device: 'Portátil',
            type: 'Apple Macbook Pro',
            location: 'Madrid, ES',
            last_active: 'Ahora',
            icon: Laptop
        },
        {
            device: 'Móvil',
            type: 'iPhone 14 Pro',
            location: 'Madrid, ES',
            last_active: 'hace 2 horas',
            icon: Smartphone
        },
        {
            device: 'Tablet',
            type: 'iPad Air',
            location: 'Barcelona, ES',
            last_active: 'hace 3 días',
            icon: Tablet
        }
    ]

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Autenticación de dos factores</CardTitle>
          <CardDescription>
            Añada una capa adicional de seguridad a su cuenta activando la autenticación de dos factores.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
                <h3 className="text-base font-medium">Mensaje de texto</h3>
                <p className="text-sm text-muted-foreground">Reciba un código por SMS para confirmar su identidad.</p>
            </div>
            <Switch />
          </div>
        </CardContent>
        <CardFooter className="border-t pt-6">
            <Button>Habilitar</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Actividad de la cuenta</CardTitle>
          <CardDescription>
            Visualiza las sesiones activas en todos tus dispositivos.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {sessions.map((session, index) => (
                <div key={index} className="flex items-center">
                    <session.icon className="mr-4 h-8 w-8 text-muted-foreground" />
                    <div className="flex-grow">
                        <div className="font-medium">{session.type}</div>
                        <div className="text-sm text-muted-foreground">{session.location} • Última actividad: {session.last_active}</div>
                    </div>
                    <Button variant="outline" size="sm">Cerrar sesión</Button>
                </div>
            ))}
        </CardContent>
        <CardFooter className="border-t pt-6 justify-end">
            <Button variant="outline">Cerrar sesión en todos los dispositivos</Button>
        </CardFooter>
      </Card>

      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">Zona de peligro</CardTitle>
          <CardDescription>
            Estas acciones son permanentes y no se pueden deshacer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Eliminar cuenta</h3>
              <p className="text-sm text-muted-foreground">
                Se eliminarán permanentemente su cuenta y todos sus datos.
              </p>
            </div>
            <Button variant="destructive">Eliminar mi cuenta</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
