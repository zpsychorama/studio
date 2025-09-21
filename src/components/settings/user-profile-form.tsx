"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import React from "react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "@/hooks/use-toast"
import Image from "next/image"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ModeToggle } from "@/components/mode-toggle"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/hooks/use-auth"

const profileFormSchema = z.object({
  name: z
    .string()
    .min(2, {
      message: "El nombre debe tener al menos 2 caracteres.",
    })
    .max(30, {
      message: "El nombre no debe tener más de 30 caracteres.",
    }),
  email: z
    .string({
      required_error: "Por favor, seleccione un correo electrónico para mostrar.",
    })
    .email(),
  font: z.string(),
})

type ProfileFormValues = z.infer<typeof profileFormSchema>


export function UserProfileForm() {
    const { user } = useAuth();
    const [font, setFont] = React.useState('inter');

    const defaultValues: Partial<ProfileFormValues> = {
        name: user?.displayName || "",
        email: user?.email || "",
        font: "inter",
    }

    React.useEffect(() => {
        document.body.classList.remove('font-inter', 'font-roboto');
        document.body.classList.add(`font-${font}`);
    }, [font]);
    
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
    mode: "onChange",
  })
  
  React.useEffect(() => {
    if (user) {
        form.reset({
            name: user.displayName || "",
            email: user.email || "",
            font: "inter",
        })
    }
  }, [user, form])

  function onSubmit(data: ProfileFormValues) {
    toast({
      title: "¡Perfil actualizado!",
      description: "La información de tu perfil se ha actualizado correctamente.",
    });
    setFont(data.font);
  }

  return (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Perfil</CardTitle>
                <CardDescription>Así es como te verán los demás en el sitio.</CardDescription>
            </div>
            <ModeToggle />
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="flex items-center space-x-4">
                    <Avatar className="h-20 w-20">
                        <Image src={user?.photoURL || "https://picsum.photos/seed/10/200/200"} alt="User avatar" width={80} height={80} data-ai-hint="person face" />
                        <AvatarFallback>{user?.email?.[0].toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <Button variant="outline">Cambiar foto</Button>
                </div>

                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                        <Input placeholder="Tu nombre" {...field} />
                    </FormControl>
                    <FormDescription>
                        Este es el nombre que se mostrará en tu perfil y en los correos electrónicos.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                        <Input placeholder="Tu dirección de correo electrónico" {...field} readOnly disabled/>
                    </FormControl>
                    <FormDescription>
                        Usaremos este correo electrónico para notificaciones e inicio de sesión. No se puede cambiar.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />

                <Separator />

                <FormField
                  control={form.control}
                  name="font"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fuente de la Aplicación</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona una fuente" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="inter">Inter</SelectItem>
                          <SelectItem value="roboto">Roboto</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Elige la tipografía que prefieras para la interfaz.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />


                <Button type="submit">Actualizar perfil</Button>
            </form>
            </Form>
        </CardContent>
    </Card>

  )
}
