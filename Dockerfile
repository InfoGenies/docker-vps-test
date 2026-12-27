FROM node:22

ENV NODE_ENV=production
WORKDIR /app

COPY --chown=node:node package*.json ./
RUN chown node:node /app
USER node
RUN npm ci

COPY --chown=node:node . .
RUN DATABASE_URL=postgresql://app:build-only@localhost:5432/tasks npm run build

EXPOSE 3000

CMD ["npm", "start"]
