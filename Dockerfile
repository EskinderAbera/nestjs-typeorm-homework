FROM node:18-alpine

WORKDIR /app

# ---- Dependencies -------------------------------------------------
COPY package*.json ./
RUN npm ci --only=production

# ---- Source ------------------------------------------------------
COPY . .

# ---- Build & helpers -----------------------------------------------
RUN apk add --no-cache netcat-openbsd \
    && npm run build \
    && chmod +x wait-for-it.sh entrypoint.sh

EXPOSE 3000

# Use the entrypoint – no CMD needed
ENTRYPOINT ["./entrypoint.sh"]