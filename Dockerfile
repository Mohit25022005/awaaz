FROM node:20-alpine

WORKDIR /app

# Copy server package files and install dependencies
COPY server/package*.json ./server/
RUN cd server && npm install --omit=dev

# Copy all source
COPY server/ ./server/
COPY client/ ./client/

WORKDIR /app/server

EXPOSE 3000

CMD ["node", "src/index.js"]
