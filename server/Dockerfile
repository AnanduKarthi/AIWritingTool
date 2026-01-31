
FROM node:20-alpine

WORKDIR /app

# Install dependencies first (better caching)
COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 8000

# Run in watch mode
CMD ["node", "--watch", "app.js"]