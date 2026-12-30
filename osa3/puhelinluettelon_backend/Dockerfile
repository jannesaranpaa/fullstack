# syntax=docker/dockerfile:1
FROM node:24-slim
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY index.js ./
COPY models ./models
COPY dist ./dist
USER node
EXPOSE 3000
CMD ["node", "index.js"]
