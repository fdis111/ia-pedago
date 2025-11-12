# IA-PEDAGO Monorepo

Plateforme pédagogique IA-first multi-tenant réunissant formateurs, apprenants et équipes pédagogiques. Ce monorepo contient l'API NestJS, le frontend Next.js, un SDK TypeScript, une librairie UI et l'infrastructure locale Docker.

## Structure

```
apps/
  api/        # API NestJS 10 (OpenAPI, Prisma, BullMQ ready)
  web/        # Frontend Next.js 15 App Router
packages/
  ui/         # composants shadcn étendus
  sdk/        # client TypeScript (ky + Zod)
  prompts/    # prompts système versionnés
infra/
  docker/     # docker compose + Dockerfile
  prisma/     # schéma, migrations, seed
  qdrant/     # instance Qdrant standalone
```

## Prérequis

* Node.js 20 + pnpm 9
* Docker & Docker Compose
* OpenAI API Key (optionnelle en local, les endpoints se replient sur des mocks)

## Installation

```bash
pnpm install
```

## Démarrage local

1. Copiez `.env.sample` vers `.env` et ajustez les secrets.
2. Lancez les services :
   ```bash
   docker compose -f infra/docker/compose.yaml up -d
   ```
3. Appliquez le schéma Prisma et seed :
   ```bash
   pnpm --filter @ia-pedago/api prisma migrate deploy
   pnpm --filter @ia-pedago/api prisma db seed
   ```
4. Démarrez les apps :
   ```bash
   pnpm --filter @ia-pedago/api dev
   pnpm --filter @ia-pedago/web dev
   ```

* Frontend : http://localhost:3000
* API + docs OpenAPI : http://localhost:3001/api/docs

## Tests & Qualité

```bash
pnpm lint
pnpm test
pnpm --filter @ia-pedago/web test    # Playwright
pnpm --filter @ia-pedago/api test    # Vitest unit
```

Scénarios E2E supplémentaires peuvent être ajoutés dans `apps/web/tests` et `apps/api/test`.

## Sécurité & multi-tenant

* Toutes les requêtes API (hors auth/health/webhooks) exigent les headers `Authorization: Bearer` et `x-tenant-id`.
* Row Level Security (RLS) activé sur PostgreSQL (voir `infra/prisma/migrations/0001_init/migration.sql`). Pensez à fixer `SET app.current_tenant='<tenant-id>'` au niveau de la connexion applicative.
* S3 (MinIO) et Qdrant sont partitionnés par tenant (`tenants/{tenant_id}` ou tags).
* Journalisation IA via table `ai_logs` + intégration Langfuse.

## Intégrations IA

* `/ai/responses` : proxy Responses API, fallback mock si `OPENAI_API_KEY` absent.
* `/ai/realtime/token` : création de token éphémère (mock si besoin).
* Prompts versionnés dans `packages/prompts`.

## Observabilité

* Pino pour les logs backend
* Langfuse pour tracer les appels IA
* OpenTelemetry prêt à connecter (instrumentation à ajouter)

## Déploiement

* CI GitHub Actions (`.github/workflows/ci.yml`) : lint, tests, build.
* Conteneur Node 20 Alpine unique (`infra/docker/node.Dockerfile`).
* Prévoir secrets (`OPENAI_API_KEY`, `JWT_SECRET`, `LANGFUSE_*`, etc.) au runtime.

## Tarification indicative

* OpenAI gpt-5 / realtime-mini selon grille publique OpenAI.
* Qdrant & MinIO auto-hébergés (coût VM). PostgreSQL 16 managé (selon fournisseur).

## Accessibilité & i18n

* Design tokens Tailwind (contrastes >= 4.5:1), composants keyboard-friendly.
* Internationalisation via `next-intl` (FR/EN). Messages additionnels à placer dans `apps/web/src/i18n`.

## Scénarios Gherkin (extraits)

```
Feature: Alerte apprenant à risque
  Scenario: Baisse de 20% entre 2 évaluations
    Given un apprenant à 75%
    When il obtient 52% au module suivant
    Then une alerte "moyenne" est créée avec recommandation IA
    And le formateur peut valider ou rejeter l’action proposée

Feature: Publication de contenu généré
  Scenario: Validation obligatoire
    Given un contenu généré par l’IA
    When je clique "Publier"
    Then la publication est bloquée tant que "Validation humaine" n’est pas confirmée
```

## Ressources complémentaires

* Connecteurs LMS : `apps/api/src/modules/lms` (Moodle prêt, Canvas à étendre).
* SDK client : `packages/sdk` (auth + cours, extensible via OpenAPI).
* UI partagée : `packages/ui` (KpiCard, AlertList, EditorIA, StoryCanvas, etc.).
