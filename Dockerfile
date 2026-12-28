FROM node:20-slim
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npx prisma generate
ARG DATABASE_URL=postgresql://build:build@localhost:5432/tasks
RUN DATABASE_URL="$DATABASE_URL" npm run build

ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "start"]