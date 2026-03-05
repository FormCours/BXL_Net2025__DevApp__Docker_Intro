# Définition de l'image de base du conteneur
FROM node:24-alpine AS web-api

# Zone de travail dans le conteneur
WORKDIR /app

# Installation du necessaire pour la WebAPI (node_module)
# - Copie les fichiers "package"
COPY package*.json .
# - Installer les dépendences (Clean Install)
RUN npm ci

# Copier le reste des fichiers (sauf les fichiers reprit par .dockerignore)
COPY . .

# Ouverture du port pour exposer la WebAPI
EXPOSE 8080

# Définir les commandes à lancer lors du démarrage du conteneur
CMD ["npm", "run", "start"]