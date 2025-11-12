import { IsEmail, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @Length(1, 150)
  name: string;

  @IsEmail()
  @Length(5, 255)
  email: string;
}
