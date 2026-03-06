FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

# Копируем остальной код приложения
COPY . .

EXPOSE 3000

CMD ["npm", "run", "docker:start"]
