
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Fragment } from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const breadcrumbNameMap: { [key: string]: string } = {
  '/dashboard': 'Panel de control',
  '/reports': 'Informes',
  '/calendar': 'Calendario',
  '/companies': 'Empresas',
  '/marketing': 'Marketing',
  '/settings': 'Configuración',
  '/clientes': 'Clientes',
};

export default function Breadcrumbs() {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(segment => segment);

  // Don't show breadcrumbs on the main dashboard page
  if (pathname === '/dashboard') {
    return null;
  }
  
  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = `/${pathSegments.slice(0, index + 1).join('/')}`;
    const name = breadcrumbNameMap[href] || segment.charAt(0).toUpperCase() + segment.slice(1);
    const isLast = index === pathSegments.length - 1;

    return { href, name, isLast };
  });

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
        <li>
          <Link href="/dashboard" className="hover:text-foreground">
            Panel de control
          </Link>
        </li>
        {breadcrumbs.map((breadcrumb, index) => (
          <Fragment key={breadcrumb.href}>
            <li className="flex items-center">
              <ChevronRight className="h-4 w-4" />
            </li>
            <li>
              <Link
                href={breadcrumb.href}
                className={cn(
                  'hover:text-foreground',
                  breadcrumb.isLast && 'text-foreground font-medium'
                )}
                aria-current={breadcrumb.isLast ? 'page' : undefined}
              >
                {breadcrumb.name}
              </Link>
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
