import { ApiProperty } from "@nestjs/swagger";

export class User {
    @ApiProperty({ description: "The user id", example: 123})
    public id!: number;
    @ApiProperty({ description: "First name of the user", example: "Mathieu"})
    public firstname!: string;
    @ApiProperty({ description: "Last name of the user", example: "Gandin"})
    public lastname!: string;
}
