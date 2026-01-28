# Imagen base
FROM node:20-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiamos primero package*.json para aprovechar cache
COPY package*.json ./

# Instalamos dependencias
RUN npm ci --omit=dev

# Copiamos el resto del proyecto
COPY . .

# Si tu app usa una carpeta uploads, asegúrate de que exista
RUN mkdir -p uploads

# Puerto (cámbialo si usas otro)
EXPOSE 3000

# Arranque
CMD ["npm", "start"]
