import { NestFactory } from '@nestjs/core';
import { Module } from '@nestjs/common';
import '@nestjs/platform-express';
import { UserService } from "./service/user.service.ts"
import { UserController } from "./api/user.controller.ts"

@Module({ providers: [UserService], controllers: [UserController] })
class AppModule {}
const app = await NestFactory.create(AppModule);

app.listen(8080);
