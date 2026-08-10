FROM node:17-alpine AS builder
WORKDIR /api
COPY package.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]