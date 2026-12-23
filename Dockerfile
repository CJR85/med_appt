FROM node:20 AS build

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20 AS runtime

WORKDIR /usr/src/app
ENV NODE_ENV=production
ENV PORT=4173

COPY server/package*.json ./server/
RUN npm ci --prefix server --omit=dev

COPY server/index.js ./server/index.js
COPY server/db.js ./server/db.js
COPY server/routes ./server/routes
COPY server/models ./server/models
COPY server/public ./server/public
COPY --from=build /usr/src/app/server/build ./server/build

EXPOSE 4173

CMD ["node", "server/index.js"]
