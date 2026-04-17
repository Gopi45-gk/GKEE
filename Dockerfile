# Stage 1: Build the Vite frontend React app
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Stage 2: Serve the app with Express (Node.js) on Google Cloud Run
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
# Install only production dependencies (express, http-proxy-middleware)
RUN npm install --omit=dev

COPY server.js .
COPY --from=builder /app/dist ./dist

# Google Cloud Run injects the PORT env variable (usually 8080)
ENV PORT=8080
EXPOSE 8080

CMD ["node", "server.js"]
