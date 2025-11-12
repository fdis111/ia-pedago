const users = [
  { email: 'admin@demo.fr', role: 'admin', status: 'actif' },
  { email: 'pedagogie@demo.fr', role: 'pedagogie', status: 'actif' },
  { email: 'formateur@demo.fr', role: 'formateur', status: 'invitation envoyée' }
];

export default function UsersPage() {
  return (
    <div className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Gestion des utilisateurs</h1>
        <p className="text-slate-300">RBAC complet : admin, pédagogie, formateur, apprenant, observateur.</p>
      </header>
      <table className="min-w-full divide-y divide-slate-800 rounded-2xl border border-slate-800">
        <thead className="bg-slate-900/60 text-left text-xs uppercase text-slate-400">
          <tr>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Rôle</th>
            <th className="px-4 py-3">Statut</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 text-sm text-slate-200">
          {users.map((user) => (
            <tr key={user.email}>
              <td className="px-4 py-3">{user.email}</td>
              <td className="px-4 py-3 capitalize">{user.role}</td>
              <td className="px-4 py-3">{user.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
