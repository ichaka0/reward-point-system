import { IsString, IsNotEmpty, IsEmail, Length } from "class-validator";

export class CreateUserDto {
   @IsString()
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
     @Length(3, 20, { message: 'Passowrd has to be at between 3 and 20 chars' })
    password: string;

    @IsString()
    @IsNotEmpty()
    @Length(2, 100)
    firstName: string;

    @IsString()
    @IsNotEmpty()
    @Length(2, 100)
    lastName: string;

    
}
