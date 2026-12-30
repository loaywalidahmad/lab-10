FROM node:24-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.js ./
COPY models ./models
COPY routes ./routes

USER node
EXPOSE 5000
CMD ["node", "server.js"]
