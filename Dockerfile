# Imagen base ligera con Node.js
FROM node:24-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiar la aplicación
COPY package.json server.js ./

# Ejecutar con un usuario sin privilegios
USER node

# Puerto en el que escucha la aplicación
EXPOSE 3000

# Comando de inicio
CMD ["node", "server.js"]
