import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNumber,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateWishlistDto {
  @ApiProperty({
    example: 'Мой вишлист',
    description: 'Название списка желаний',
  })
  @IsString()
  @MinLength(1)
  @MaxLength(250)
  name: string;

  @ApiProperty({
    example: 'https://i.pravatar.cc/150?img=3',
    description: 'Ссылка на изображение обложки списка',
  })
  @IsString()
  @IsUrl()
  image: string;

  @ApiProperty({
    type: [Number],
    example: [1],
    description: 'Массив идентификаторов желаний (wishes)',
  })
  @IsArray()
  @IsNumber({}, { each: true })
  itemsId: number[];
}
