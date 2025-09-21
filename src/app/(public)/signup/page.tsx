'use client';

import { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const provider = new GoogleAuthProvider();
const ALLOWED_DOMAIN = 'ecci.edu.co';

export default function SignupPage() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleGoogleSignUp = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (user.email && user.email.endsWith(`@${ALLOWED_DOMAIN}`)) {
         // You could add logic here to create a user profile in your own database
        toast({
          title: '¡Cuenta creada!',
          description: 'Te hemos registrado correctamente.',
        });
        router.push('/dashboard');
      } else {
        // If the domain is not allowed, sign the user out immediately
        await auth.signOut();
        throw new Error(`Acceso denegado. Solo se permiten cuentas del dominio @${ALLOWED_DOMAIN}.`);
      }
    } catch (error: any) {
      console.error(error.code, error.message);
      toast({
        variant: 'destructive',
        title: 'Error al registrarse',
        description: error.message || 'No se pudo crear la cuenta. Por favor, inténtalo de nuevo.',
      });
    } finally {
      setLoading(false);
    }
  };

  const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 48 48" {...props}>
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.804 12.12C34.553 8.163 29.653 6 24 6C12.955 6 4 14.955 4 26s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.843-5.843A19.927 19.927 0 0 0 24 6c-5.653 0-10.553 2.163-14.804 5.621l-6.89-5.436z" />
      <path fill="#4CAF50" d="M24 46c5.653 0 10.553-2.163 14.804-5.621l-6.89-5.436C30.039 38.079 27.265 40 24 40c-5.04 0-9.345-3.108-11.124-7.481l-6.571 4.819A19.94 19.94 0 0 0 24 46z" />
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.447-2.274 4.488-4.384 5.961l6.89 5.436C43.045 36.143 46 31.293 46 26c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
  );

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Crear una cuenta</CardTitle>
          <CardDescription>
            Usa tu cuenta de Google para registrarte en Movilventas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={handleGoogleSignUp}
            className="w-full"
            disabled={loading}
            variant="outline"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <>
                <GoogleIcon className="mr-2 h-5 w-5" />
                Registrarse con Google
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
