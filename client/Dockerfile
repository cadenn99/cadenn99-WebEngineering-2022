FROM node:16-alpine as builder

# Stage 1 - Setup
WORKDIR /client
COPY . ./
RUN npm install
RUN npm run-script build

# Stage 2 - Deploy with NGNIX
FROM nginx:1.16-alpine

COPY --from=builder /client/dist /var/www
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 2000

ENTRYPOINT ["nginx","-g","daemon off;"]
