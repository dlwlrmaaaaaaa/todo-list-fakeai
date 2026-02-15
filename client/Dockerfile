FROM node:22-alpine AS base
WORKDIR /app
COPY package*.json ./

FROM base AS development
ENV NODE_ENV=development
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

FROM base AS build
ENV NODE_ENV=production
ARG VITE_API_BASE_URL=http://localhost:5000/api
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm ci --include=dev
COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS production
RUN apk add --no-cache openssl
COPY nginx.prod.conf.template /etc/nginx/templates/default.conf.template
COPY docker-entrypoint-init-cert.sh /docker-entrypoint.d/10-init-cert.sh
RUN chmod +x /docker-entrypoint.d/10-init-cert.sh
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80 443
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD wget -q -O /dev/null http://localhost/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
