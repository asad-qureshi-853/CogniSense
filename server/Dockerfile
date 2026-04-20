FROM node:18

WORKDIR /app

# install python for AI scripts
RUN apt-get update && apt-get install -y python3 python3-pip

COPY . .

RUN npm install --legacy-peer-deps

EXPOSE 5000

CMD ["node", "server.js"]