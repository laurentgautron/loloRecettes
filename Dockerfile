FROM node:22-alpine

WORKDIR /app

COPY packages.*json .

RUN npm install

COPY . .

CMD ["npm", "run", "dev"]