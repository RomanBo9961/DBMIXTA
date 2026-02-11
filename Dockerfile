# Usamos una versión de Node estable
FROM node:20-alpine

# Instalamos el CLI de Nest de forma global para que el comando 'nest' exista
RUN npm install -g @nestjs/cli

WORKDIR /usr/src/app

# Copiamos los archivos de dependencias
COPY package*.json ./

# Instalamos TODO (incluyendo dependencias de desarrollo)
RUN npm install

# Copiamos el resto de tu código
COPY . .

# Exponemos el puerto de Nest
EXPOSE 3000

# Comando para arrancar en modo reloj (watch)
CMD ["npm", "run", "start:dev"]
