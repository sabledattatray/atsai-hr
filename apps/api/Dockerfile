FROM node:22-alpine AS base
RUN npm install -g pnpm@10.33.2
WORKDIR /app

# Dependencies Stage
FROM base AS dependencies
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY packages/config/package.json ./packages/config/
COPY packages/database/package.json ./packages/database/
COPY packages/types/package.json ./packages/types/
COPY packages/validation/package.json ./packages/validation/
COPY apps/api/package.json ./apps/api/

RUN pnpm install --frozen-lockfile=false

# Build Stage
FROM dependencies AS builder
COPY . .
RUN pnpm --filter @atsai/config build
RUN pnpm --filter @nexora/database db:generate
RUN pnpm --filter @nexora/types build
RUN pnpm --filter @nexora/validation build
RUN pnpm --filter @nexora/api build

# Runner Stage
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN npm install -g pnpm@10.33.2

COPY --from=builder /app /app

EXPOSE 4000
CMD ["pnpm", "--filter", "@nexora/api", "start:prod"]
