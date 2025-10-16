import { Controller, HttpStatus, Get, Param } from "@nestjs/common";
import { UserService } from "../service/user.service.ts";
import { User } from "./user.model.ts";
import { ApiResponse } from "@nestjs/swagger";

@Controller("users")
export class UserController {
    constructor(private readonly helloService: UserService) {}

    @Get(":userId")
    @ApiResponse({
        status: HttpStatus.OK,
        description: "The found User",
        type: User,
    })
    public get(@Param("userId") userId: string) {
        return this.helloService.get(userId);
    }
}
