FROM node

WORKDIR /app

COPY . /app

RUN npm install

CMD ["node", "main.ts"]
