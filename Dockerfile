FROM node:24-alpine AS runner
  LABEL maintainer="Airscript <francesco@airscript.it>"
  WORKDIR /opt/analscript
  COPY package.json analscript.js cli.js ./
  COPY lib ./lib

  # The package has no runtime dependencies, so linking the CLI is the whole install.
  RUN \
    chmod +x cli.js && \
    ln -s /opt/analscript/cli.js /usr/local/bin/analscript

  WORKDIR /tmp
  COPY entrypoint.sh .
  ENTRYPOINT [ "./entrypoint.sh" ]
  CMD [ "/bin/sh" ]
