'use client';

import { useState } from 'react';
import { Button } from '@ia-pedago/ui';
import { useRouter } from 'next/navigation';

const roleRoutes: Record<string, string> = {
  admin: '/a/dashboard',
  pedagogie: '/f/analytics',
  formateur: '/f/dashboard',
  apprenant: '/me/dashboard',
  observateur: '/a/dashboard'
};

export function TenantSwitcher() {
  const router = useRouter();
  const [tenant, setTenant] = useState('demo');
  const [role, setRole] = useState<keyof typeof roleRoutes>('formateur');

  return (
    <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
      <p className="text-sm text-slate-300">
        Sélectionnez un tenant et un rôle pour explorer les espaces IA-PEDAGO.
      </p>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="flex flex-col text-sm text-slate-200">
          Tenant
          <input
            className="mt-1 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 focus:border-primary focus:outline-none"
            value={tenant}
            onChange={(event) => setTenant(event.target.value)}
          />
        </label>
        <label className="flex flex-col text-sm text-slate-200">
          Rôle
          <select
            className="mt-1 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 focus:border-primary focus:outline-none"
            value={role}
            onChange={(event) => setRole(event.target.value as keyof typeof roleRoutes)}
          >
            {Object.keys(roleRoutes).map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <Button
          className="mt-2 md:mt-6"
          onClick={() => {
            const destination = roleRoutes[role];
            router.push(`${destination}?tenant=${tenant}`);
          }}
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
