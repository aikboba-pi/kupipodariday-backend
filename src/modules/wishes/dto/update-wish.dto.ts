import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsUrl,
  IsNumber,
  Min,
  Length,
} from 'class-validator';

export class UpdateWishDto {
  @ApiPropertyOptional({
    description: 'Название подарка',
    example: 'Игровая приставка',
  })
  @IsOptional()
  @IsString()
  @Length(1, 250)
  name?: string;

  @ApiPropertyOptional({
    description: 'Ссылка на магазин',
    example: 'https://market.yandex.ru/...',
  })
  @IsOptional()
  @IsUrl()
  link?: string;

  @ApiPropertyOptional({
    description: 'Ссылка на изображение',
    example: 'https://i.imgur.com/...',
  })
  @IsOptional()
  @IsUrl()
  image?: string;

  @ApiPropertyOptional({ description: 'Стоимость подарка', example: 15000 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  price?: number;

  @ApiPropertyOptional({
    description: 'Описание подарка',
    example: 'Обязательно второй ревизии',
  })
  @IsOptional()
  @IsString()
  @Length(1, 1024)
  description?: string;
}
