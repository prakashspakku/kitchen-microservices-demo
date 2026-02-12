FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev && mkdir -p test-results && npm run build || true
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
