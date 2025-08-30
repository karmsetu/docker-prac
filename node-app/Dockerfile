FROM oven/bun:1 AS base

# Set working directory 
WORKDIR /home/app

# Copy and install dependencies first 
COPY package.json bun.lock ./
RUN bun install

# Copy source code
COPY index.ts ./

# Run the app
CMD ["bun", "index.ts"]