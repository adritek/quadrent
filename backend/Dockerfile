FROM node:26.15.1-alpine

WORKDIR /app

COPY package*.json ./
# RUN npm ci --ignore-scripts --no-workspaces
RUN npm install --ignore-scripts

COPY . .

RUN npm run build

EXPOSE 3001

CMD [ "node", "dist/index.js"]