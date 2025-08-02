# 1. Build stage (Vite uchun)
FROM node:22-alpine AS builder

# Ishchi katalog yaratish
WORKDIR /app

# package.json va package-lock.json fayllarni nusxalash
COPY package*.json ./

# Node modulalarni o‘rnatish
RUN npm install

# Source fayllarni nusxalash
COPY . .

# Vite build
RUN npm run build

# 2. Production stage (nginx bilan)
FROM nginx:alpine

# Build qilingan dist fayllarni nginx papkasiga ko‘chirish
COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

# Nginx uchun port ochish
EXPOSE 80

# Nginx'ni ishga tushirish
CMD ["nginx", "-g", "daemon off;"]