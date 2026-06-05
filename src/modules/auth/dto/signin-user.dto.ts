import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SigninUserDto {
  @ApiProperty({
    example: 'exampleuser',
    description: 'Имя пользователя для входа',
    minLength: 1,
    maxLength: 64,
  })
  @IsString()
  @IsNotEmpty({ message: 'Имя пользователя обязательно' })
  @MinLength(1)
  @MaxLength(64)
  username: string;

  @ApiProperty({
    example: 'somestrongpassword',
    description: 'Пароль пользователя',
    minLength: 2,
  })
  @IsString()
  @IsNotEmpty({ message: 'Пароль обязателен' })
  @MinLength(2)
  password: string;
}
