FROM node:18-alpine

WORKDIR /home/container

# Install dependencies
RUN apk add --no-cache bash curl wget git

# Copy package files
COPY package*.json ./

# Install node packages
RUN npm ci --only=production

# Copy app files
COPY . .

# Create data directory for session storage
RUN mkdir -p /home/container/data

# Expose port (for health checks)
EXPOSE 3000

# Set environment
ENV NODE_ENV=production

# Start command
CMD ["npm", "start"]
