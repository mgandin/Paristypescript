import { assertEquals } from "https://deno.land/std@0.204.0/assert/mod.ts";
import { describe, it } from "https://deno.land/std@0.204.0/testing/bdd.ts";
import { UserController } from "../api/user.controller.ts";
import { UserService } from "../service/user.service.ts";

describe("UserController", () => {

    it("gets a user given an Id", async () => {
        // Given
        const userController = new UserController(new UserService());

        // When
        const user = await userController.get("123");

        // Then
        assertEquals(user, {
            id: 123,
            firstname: "Mathieu",
            lastname: "Gandin"
        });
    });
});
