# Docker Practice

## Custome Image (Node Application)

1. basic docker file(unoptimised)

```Dockerfile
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
```

2. build the image

```bash
docker build -t my-app .
```

3. run the image

```bash
docker run -it my-app
```

> use this command to remove the container as soon as it ends: `docker run -it --rm my-app`
> use this command to detach the container: `docker run -itd  my-app`

> you will notice that by default you are on `/home/app` dir

### Optimisation

> note that the current size of image is 411 MB

1. go to [docker](https://hub.docker.com/r/oven/bun/tags)
2. install alpine version of bun

```Dockerfile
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
```

> image size has been reduced to half

4. for further layer optimisation,

-   setup working dir first
-   > then copy package.json
-   > then install packages
-   > copy src files
-   > run

### PORT MAPPING

1. Manual PORT MAPPING

```bash
docker run -it -p 8000:8000 my-app
```

> `docker run -it(interactive) -p(port) local_machine_port:host_server_machine_port app_name`

2. automatic port mapping

-   go to DockerFile and add this command: `EXPOSE 8000`
    > note: 8000 is the port assigned in the `index.ts` file of src directory
-   write this command on terminal

```bash
docker run -it -P my-app
```

-   now `docker ps`
-   and you can grab the port automatically assigned to you by docker

## Publishing

1. create docker account and sign-in
2. create a repo
3. re-build the image with repo name like `docker build -t karmsetu/bun-express-app .`
4. run `docker login` if you aren't already logged in
5. now `docker push karmsetu/bun-express-app`
6. now you can download this image from anywhere
    > [link](https://hub.docker.com/repository/docker/karmsetu/bun-express-app/general)
