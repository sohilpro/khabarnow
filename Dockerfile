# syntax=docker/dockerfile:1
# اگر Docker Hub در دسترس نیست: --build-arg BASE_IMAGE=<ایمیج node در میرور شما>
ARG BASE_IMAGE=node:22-alpine

# ---------- ۱) وابستگی‌ها ----------
FROM ${BASE_IMAGE} AS deps
WORKDIR /app
ARG NPM_REGISTRY=https://registry.npmjs.org/
COPY package.json package-lock.json ./
RUN npm config set registry "${NPM_REGISTRY}" \
 && npm ci --no-audit --no-fund

# ---------- ۲) ساخت ----------
FROM ${BASE_IMAGE} AS builder
WORKDIR /app
# آدرس سایت هنگام build داخل کد قرار می‌گیرد (سایت‌مپ، RSS، JSON-LD)
ARG SITE_URL=http://localhost:3000
ENV NEXT_PUBLIC_SITE_URL=${SITE_URL} \
    NEXT_TELEMETRY_DISABLED=1 \
    DATABASE_URL=file:./data/build.db \
    SEED_SKIP_ADMIN=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# دیتابیس نمونه: هم برای prerender هنگام build و هم برای اولین اجرای کانتینر
RUN npm run db:seed
RUN npm run build
# بررسی اینکه باینری libsql داخل خروجی standalone هست
RUN cd .next/standalone && node -e "require('@libsql/client').createClient({ url: ':memory:' }); console.log('libsql OK')"
RUN mkdir -p /seed && cp data/build.db /seed/demo.db

# ---------- ۳) اجرا ----------
FROM ${BASE_IMAGE} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    DATABASE_URL=file:/app/data/khabarnow.db \
    UPLOAD_DIR=/app/data/uploads \
    SEED_DB_PATH=/app/seed/demo.db

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/drizzle ./drizzle
COPY --from=builder --chown=nextjs:nodejs /seed ./seed
RUN mkdir -p /app/data && chown nextjs:nodejs /app/data

USER nextjs
EXPOSE 3000
VOLUME ["/app/data"]

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1

CMD ["node", "server.js"]