# Etapa 1: Build aplicație
FROM node:20 AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Etapa 2: Imagine finală cu server Next.js
FROM node:20
WORKDIR /app

# Copiază toate fișierele necesare
COPY --from=builder /app ./

EXPOSE 3000

CMD ["npm", "start"]
