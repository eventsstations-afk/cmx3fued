FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY react-app/package.json react-app/package-lock.json ./react-app/
RUN npm --prefix react-app ci --no-audit --no-fund
COPY react-app ./react-app
RUN npm --prefix react-app run build
COPY server ./server
COPY public ./public
ENV PORT=3000
ENV HOST=0.0.0.0
EXPOSE 3000
CMD ["node", "server/server.js"]
