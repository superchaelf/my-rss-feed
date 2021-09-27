export interface IUser {
    id : string;
    username : string;
    password : string;
    userEmail : string;
    roles : string;
    accessToken? : string;
}

export class User implements IUser {
    id: string;
    username: string;
    password: string;
    userEmail: string;
    roles : string;

    constructor(id: string, username: string, password: string ,userEmail: string, roles: string){
        this.id = id;
        this.username = username;
        this.password = password;
        this.userEmail = userEmail;
        this.roles = roles;
    }
    
}