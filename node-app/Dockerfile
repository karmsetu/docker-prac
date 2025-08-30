# base image
FROM ubuntu

# Install BUN and NPM
# Install dependencies
RUN apt update && apt install -y unzip curl

# Install Bun
RUN curl -fsSL https://bun.sh/install | bash

#  Add Bun to PATH
ENV BUN_INSTALL=/root/.bun
ENV PATH=$BUN_INSTALL/bin:$PATH

# copy files
COPY index.ts /home/app/index.ts
COPY package.json /home/app/package.json 
COPY bun.lock /home/app/bun.lock 

# Go to the working directory
WORKDIR /home/app

# Install the modules/libs
RUN bun install