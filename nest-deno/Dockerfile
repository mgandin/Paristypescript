FROM denoland/deno:2.5.1
EXPOSE 8080
WORKDIR /app

RUN chown deno /app
USER deno
COPY src ./

ADD . .
ADD --chown=deno:deno . .
RUN deno cache --allow-scripts=npm:@nestjs/core src/main.ts

CMD ["deno", "task", "dev"]
