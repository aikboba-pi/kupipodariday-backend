import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UserPublicProfileResponseDto {
  @Expose()
  @ApiProperty({ example: 5 })
  id!: number;

  @Expose()
  @ApiProperty({
    example: 'user',
    minLength: 1,
    maxLength: 64,
  })
  username!: string;

  @Expose()
  @ApiProperty({
    example: 'Пока ничего не рассказал о себе',
    minLength: 1,
    maxLength: 200,
  })
  about!: string;

  @Expose()
  @ApiProperty({
    example: 'https://i.pravatar.cc/300',
  })
  avatar!: string;

  @Expose()
  @ApiProperty({
    example: '2025-01-01T12:00:00.000Z',
    format: 'date-time',
    type: String,
  })
  createdAt!: Date;

  @Expose()
  @ApiProperty({
    example: '2025-01-02T12:00:00.000Z',
    format: 'date-time',
    type: String,
  })
  updatedAt!: Date;
}
