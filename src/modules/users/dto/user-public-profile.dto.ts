import { ApiProperty } from '@nestjs/swagger';

export class UserPublicProfileResponseDto {
  @ApiProperty({ example: 5 })
  id: number;

  @ApiProperty({
    example: 'user',
    minLength: 1,
    maxLength: 64,
  })
  username: string;

  @ApiProperty({
    example: 'Пока ничего не рассказал о себе',
    minLength: 1,
    maxLength: 200,
  })
  about: string;

  @ApiProperty({
    example: 'https://i.pravatar.cc/300',
  })
  avatar: string;

  @ApiProperty({
    format: 'date-time',
    type: String,
  })
  createdAt: Date;

  @ApiProperty({
    format: 'date-time',
    type: String,
  })
  updatedAt: Date;
}
