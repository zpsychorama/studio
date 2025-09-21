"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import React from "react"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { toast } from "@/hooks/use-toast"
import Image from "next/image"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/hooks/use-auth"
import { Badge } from "@/components/ui/badge"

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


export function UserProfileForm() {
    const { user } = useAuth();

    const defaultValues: Partial<ProfileFormValues> = {
        name: user?.displayName || "",
        email: user?.email || "",
    }
    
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
        })
    }
  }, [user, form])

  function onSubmit(data: ProfileFormValues) {
    toast({
      title: "¡Perfil actualizado!",
      description: "La información de tu perfil se ha actualizado correctamente.",
    });
  }

  const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 48 48" {...props}>
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.804 12.12C34.553 8.163 29.653 6 24 6C12.955 6 4 14.955 4 26s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.843-5.843A19.927 19.927 0 0 0 24 6c-5.653 0-10.553 2.163-14.804 5.621l-6.89-5.436z" />
      <path fill="#4CAF50" d="M24 46c5.653 0 10.553-2.163 14.804-5.621l-6.89-5.436C30.039 38.079 27.265 40 24 40c-5.04 0-9.345-3.108-11.124-7.481l-6.571 4.819A19.94 19.94 0 0 0 24 46z" />
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.447-2.274 4.488-4.384 5.961l6.89 5.436C43.045 36.143 46 31.293 46 26c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
  );

  return (
    <div className="space-y-8">
        <section>
            <h2 className="text-xl font-semibold">Detalles del Perfil</h2>
            <Separator className="mt-4" />
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem className="grid grid-cols-3 items-center gap-4">
                            <label className="text-sm font-medium text-muted-foreground">Perfil</label>
                            <div className="col-span-2 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Avatar className="h-10 w-10">
                                        {user?.photoURL && <Image src={user.photoURL} alt="User avatar" width={40} height={40} data-ai-hint="person face" />}
                                        <AvatarFallback>{user?.displayName?.charAt(0).toUpperCase()}</AvatarFallback>
                                    </Avatar>
                                    <FormControl>
                                        <Input placeholder="Tu nombre" {...field} className="w-auto" />
                                    </FormControl>
                                </div>
                                <Button type="submit" variant="outline">Actualizar Perfil</Button>
                            </div>
                        </FormItem>
                    )}
                />
            </form>
            </Form>
        </section>
        
        <Separator />

        <section className="space-y-6">
            <h2 className="text-xl font-semibold">Direcciones de correo</h2>
             <div className="grid grid-cols-3 items-center gap-4">
                <div />
                <div className="col-span-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                        <span>{user?.email}</span>
                        <Badge>Primario</Badge>
                    </div>
                     <Button variant="ghost" size="icon" className="size-8">
                        <span className="sr-only">Más opciones</span>
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.625 2.5C8.625 3.12132 8.12132 3.625 7.5 3.625C6.87868 3.625 6.375 3.12132 6.375 2.5C6.375 1.87868 6.87868 1.375 7.5 1.375C8.12132 1.375 8.625 1.87868 8.625 2.5ZM8.625 7.5C8.625 8.12132 8.12132 8.625 7.5 8.625C6.87868 8.625 6.375 8.12132 6.375 7.5C6.375 6.87868 6.87868 6.375 7.5 6.375C8.12132 6.375 8.625 6.87868 8.625 7.5ZM7.5 13.625C8.12132 13.625 8.625 13.1213 8.625 12.5C8.625 11.8787 8.12132 11.375 7.5 11.375C6.87868 11.375 6.375 11.8787 6.375 12.5C6.375 13.1213 6.87868 13.625 7.5 13.625Z" fill="currentColor"></path></svg>
                    </Button>
                </div>
            </div>
             <div className="grid grid-cols-3 items-center gap-4">
                <div/>
                <div className="col-span-2">
                    <Button variant="ghost" className="text-muted-foreground p-0 h-auto hover:bg-transparent hover:text-foreground">
                        <Plus className="size-4 mr-2"/>
                        Añadir dirección de correo
                    </Button>
                </div>
            </div>
        </section>

        <Separator />
        
        <section className="space-y-6">
            <h2 className="text-xl font-semibold">Cuentas conectadas</h2>
             <div className="grid grid-cols-3 items-center gap-4">
                <div/>
                <div className="col-span-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                        <GoogleIcon className="size-5" />
                        <span className="font-semibold">Google</span>
                        <span>•</span>
                        <span>{user?.email}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="size-8">
                        <span className="sr-only">Más opciones</span>
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.625 2.5C8.625 3.12132 8.12132 3.625 7.5 3.625C6.87868 3.625 6.375 3.12132 6.375 2.5C6.375 1.87868 6.87868 1.375 7.5 1.375C8.12132 1.375 8.625 1.87868 8.625 2.5ZM8.625 7.5C8.625 8.12132 8.12132 8.625 7.5 8.625C6.87868 8.625 6.375 8.12132 6.375 7.5C6.375 6.87868 6.87868 6.375 7.5 6.375C8.12132 6.375 8.625 6.87868 8.625 7.5ZM7.5 13.625C8.12132 13.625 8.625 13.1213 8.625 12.5C8.625 11.8787 8.12132 11.375 7.5 11.375C6.87868 11.375 6.375 11.8787 6.375 12.5C6.375 13.1213 6.87868 13.625 7.5 13.625Z" fill="currentColor"></path></svg>
                    </Button>
                </div>
            </div>
             <div className="grid grid-cols-3 items-center gap-4">
                <div/>
                <div className="col-span-2">
                     <Button variant="ghost" className="text-muted-foreground p-0 h-auto hover:bg-transparent hover:text-foreground">
                        <Plus className="size-4 mr-2"/>
                        Conectar cuenta
                    </Button>
                </div>
            </div>
        </section>
    </div>
  )
}
