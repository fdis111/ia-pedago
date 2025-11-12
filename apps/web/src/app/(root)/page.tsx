import Link from 'next/link';
import { TenantSwitcher } from '@/components/tenant-switcher';

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 py-24">
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-primary/20 px-3 py-1 text-sm text-primary-foreground">
            IA-PEDAGO
          </span>
          <span className="text-sm text-slate-300">
            RGPD • Multi-tenant • OpenAI native
          </span>
        </div>
        <h1 className="text-4xl font-bold md:text-6xl">
          Copilote pédagogique pour institutions, formateurs et apprenants.
        </h1>
        <p className="max-w-2xl text-lg text-slate-300">
          Centralisez la création de contenus, le feedback IA, les analytics pédagogiques et les connecteurs LMS dans une plateforme API-first sécurisée.
        </p>
        <TenantSwitcher />
      </section>
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <FeatureCard
          title="Studio IA"
          description="Générez storyboard, activités et feedback avec validation humaine obligatoire."
          href="/f/content-studio"
        />
        <FeatureCard
          title="Analytics apprenants"
          description="Visualisez les progrès, détectez les risques et agissez en équipe."
          href="/f/analytics"
        />
        <FeatureCard
          title="Compagnon IA"
          description="Accompagnez chaque apprenant avec un tuteur contextuel, quiz adaptatifs et ressources."
          href="/me/tutor"
        />
      </section>
    </main>
  );
}

function FeatureCard({ title, description, href }: { title: string; description: string; href: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-primary/60 hover:bg-slate-900"
    >
      <h2 className="text-xl font-semibold group-hover:text-primary-foreground">{title}</h2>
      <p className="text-sm text-slate-300">{description}</p>
      <span className="text-sm text-primary-foreground">Explorer →</span>
    </Link>
  );
}
