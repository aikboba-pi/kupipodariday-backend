import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateWishlistDto {
  @ApiProperty({
    example: 'Мой вишлист',
    description: 'Название списка желаний',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(250)
  name?: string;

  @ApiProperty({
    example: 'https://i.pravatar.cc/150?img=3',
    description: 'Ссылка на изображение обложки списка',
    required: false,
  })
  @IsOptional()
  @IsString()
  @IsUrl()
  image?: string;

  @ApiProperty({
    type: [Number],
    example: [1],
    description: 'Массив идентификаторов желаний (wishes)',
    required: false,
  })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  itemsId?: number[];
}
