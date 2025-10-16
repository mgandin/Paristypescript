import { User } from "../api/user.model.ts";

const AUTHORIZED_ID= "123";

export const isUserDisplayable = (userId: string): boolean => userId === AUTHORIZED_ID;

export class UserService {

    public get(userId: string): Promise<User> {
        if(isUserDisplayable(userId)) {
            return Promise.resolve({
                id: Number(userId),
                firstname: "Mathieu",
                lastname: "Gandin"
            });
        } else {
            throw new Error ("User Not Found");
        }
    }
}
