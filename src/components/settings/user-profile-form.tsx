"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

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
})

type ProfileFormValues = z.infer<typeof profileFormSchema>

const defaultValues: Partial<ProfileFormValues> = {
  name: "Admin User",
  email: "admin@movilventas.com",
}

export function UserProfileForm() {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
    mode: "onChange",
  })

  function onSubmit(data: ProfileFormValues) {
    toast({
      title: "¡Perfil actualizado!",
      description: "La información de tu perfil se ha actualizado correctamente.",
    })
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
                        <Image src="https://picsum.photos/seed/10/200/200" alt="User avatar" width={80} height={80} data-ai-hint="person face" />
                        <AvatarFallback>AU</AvatarFallback>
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
                        <Input placeholder="Tu dirección de correo electrónico" {...field} />
                    </FormControl>
                    <FormDescription>
                        Usaremos este correo electrónico para notificaciones e inicio de sesión.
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
