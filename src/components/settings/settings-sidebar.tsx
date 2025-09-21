"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Shield } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Perfil", href: "/settings", icon: User },
  { name: "Seguridad", href: "/settings/security", icon: Shield, disabled: true },
];

export function SettingsSidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col space-y-1">
      {navItems.map((item) => (
        <Button
          key={item.name}
          asChild
          variant="ghost"
          disabled={item.disabled}
          className={cn(
            "justify-start",
            pathname === item.href && "bg-muted hover:bg-muted"
          )}
        >
          <Link href={item.href}>
            <item.icon className="mr-2 h-4 w-4" />
            {item.name}
          </Link>
        </Button>
      ))}
    </nav>
  );
}
