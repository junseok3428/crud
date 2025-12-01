# 1. Node.js 베이스 이미지
FROM node:20-alpine

# 2. 작업 디렉토리 설정
WORKDIR /app

# 3. 의존성 설치
COPY package*.json ./
RUN npm install

# 4. 소스 코드 복사
COPY . .

# 5. 서버 포트 노출
EXPOSE 8080

# 6. 컨테이너 시작 명령
CMD ["node", "src/index.js"]
