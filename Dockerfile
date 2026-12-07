# This file is the main docker file configurations

# Official Node JS runtime as a parent image
FROM node:20.0-alpine

# Set the working directory to ./app
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10.20.0 --activate

# Install app dependencies
COPY package.json pnpm-lock.yaml .npmrc ./

RUN apk add --no-cache git

# Install any needed packages
RUN pnpm install --frozen-lockfile

# Bundle app source
COPY . /app

# Make port 3000 available to the world outside this container
EXPOSE 3000

# Run the dev server when the container launches
CMD ["pnpm", "start"]
