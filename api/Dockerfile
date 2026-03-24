# /frontend/Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# If you use React, the port is usually 3000. If Vite, it is 5173. 
EXPOSE 3000 
CMD ["npm", "start"]