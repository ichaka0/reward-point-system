import { IsString, IsNotEmpty, IsEmail, Length } from "class-validator";

export class LoginAuthDto  {
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    @Length(6, 100)
    password: string;
}