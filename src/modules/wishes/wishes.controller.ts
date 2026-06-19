import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { WishesService } from './wishes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateWishDto } from './dto/create-wish.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UpdateWishDto } from './dto/update-wish.dto';

@Controller('wishes')
export class WishesController {
  constructor(private readonly wishesService: WishesService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Req() req, @Body() createWishDto: CreateWishDto) {
    return await this.wishesService.create(req.user.id, createWishDto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  @ApiOperation({ summary: 'Обновить данные о подарке' })
  @ApiResponse({ status: 200, description: 'Подарок успешно обновлен' })
  @ApiResponse({
    status: 403,
    description:
      'Нельзя редактировать чужие подарки или менять цену, когда уже есть участники',
  })
  async updateWish(
    @Param('id', ParseIntPipe) id: number,
    @Req() req,
    @Body() updateWishDto: UpdateWishDto,
  ) {
    return this.wishesService.updateWish(id, updateWishDto, req.user.id);
  }
}
