FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

EXPOSE 4000
CMD ["npm", "run", "start:dev"]
# 개발 중에는 소스 변경이 잦으니 dev 명령어를 사용하도록 설정하세요.