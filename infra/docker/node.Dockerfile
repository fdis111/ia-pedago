FROM node:20-alpine AS base
WORKDIR /app
COPY package.json pnpm-workspace.yaml tsconfig.base.json ./
COPY apps ./apps
COPY packages ./packages
COPY infra ./infra
RUN corepack enable && corepack prepare pnpm@9.1.0 --activate
RUN pnpm install --frozen-lockfile || pnpm install
ARG APP_PATH
WORKDIR /app/${APP_PATH}
RUN pnpm install --frozen-lockfile || pnpm install
RUN pnpm build || pnpm -r run build
CMD ["pnpm", "dev"]
