import { ApiProperty } from '@nestjs/swagger';

export class UserProfileResponseDto {
  @ApiProperty({
    example: 5,
    description: 'Уникальный идентификатор пользователя',
  })
  id: number;

  @ApiProperty({
    example: 'user',
    minLength: 1,
    maxLength: 64,
    description: 'Имя пользователя',
  })
  username: string;

  @ApiProperty({
    example: 'Пока ничего не рассказал о себе',
    minLength: 1,
    maxLength: 200,
    description: 'Описание профиля',
  })
  about: string;

  @ApiProperty({
    example: 'https://i.pravatar.cc/300',
    description: 'Ссылка на аватар пользователя',
  })
  avatar: string;

  @ApiProperty({
    example: 'user@yandex.ru',
    description: 'Электронная почта пользователя (видна только владельцу)',
  })
  email: string;

  @ApiProperty({
    type: String,
    format: 'date-time',
    description: 'Дата регистрации',
  })
  createdAt: Date;

  @ApiProperty({
    type: String,
    format: 'date-time',
    description: 'Дата последнего обновления профиля',
  })
  updatedAt: Date;
}
