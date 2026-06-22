import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class FindUsersDto {
  @ApiProperty({
    description: 'username или email',
    example: 'some@ya.ru',
  })
  @IsString()
  @IsNotEmpty()
  query: string;
}
