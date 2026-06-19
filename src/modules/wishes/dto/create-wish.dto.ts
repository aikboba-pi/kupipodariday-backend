import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsUrl, Length, Min } from 'class-validator';

export class CreateWishDto {
  @ApiProperty({ example: 'iPhone 15 Pro', minLength: 1, maxLength: 250 })
  @IsString()
  @Length(1, 250)
  name: string;

  @ApiProperty({ example: 'https://example.com/iphone-15-pro' })
  @IsUrl()
  link: string;

  @ApiProperty({ example: 'https://example.com/image.jpg' })
  @IsUrl()
  image: string;

  @ApiProperty({ example: 100000, minimum: 1 })
  @IsNumber()
  @Min(1)
  price: number;

  @ApiProperty({
    example: 'Хочу этот подарок на день рождения',
    minLength: 1,
    maxLength: 1024,
  })
  @IsString()
  @Length(1, 1024)
  description: string;
}
