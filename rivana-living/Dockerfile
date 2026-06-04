# Dockerfile for Next.js app deployment on Cloud Run
FROM node:24-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000
ENV HOST 0.0.0.0
CMD ["npm", "start"]
