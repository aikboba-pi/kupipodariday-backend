import {
  Controller,
  Get,
  Patch,
  Body,
  UseGuards,
  Req,
  Param,
  Post,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserProfileResponseDto } from './dto/user-profile-response.dto';
import { WishesService } from '../wishes/wishes.service';
import { UserPublicProfileResponseDto } from './dto/user-public-profile-response.dto';
import { FindUsersDto } from './dto/find-users.dto';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly wishesService: WishesService,
  ) {}

  @Get('me')
  @ApiOperation({
    summary: 'Получить профиль текущего пользователя',
    operationId: 'UsersController_findOwn',
  })
  @ApiResponse({
    status: 200,
    type: UserProfileResponseDto,
    description: 'Успешное получение данных профиля',
  })
  findOwn(@Req() req) {
    // В req.user обычно попадают данные из JWT стратегии
    return this.usersService.findById(req.user.id);
  }

  @Get(':username')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ operationId: 'UsersController_findOne' })
  @ApiResponse({
    status: 200,
    type: UserPublicProfileResponseDto,
  })
  async findOne(
    @Param('username') username: string,
  ): Promise<UserPublicProfileResponseDto> {
    return this.usersService.findPublicProfileByUsername(username);
  }

  @Patch('me')
  @ApiOperation({
    summary: 'Обновить профиль текущего пользователя',
    operationId: 'UsersController_update',
  })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({
    status: 200,
    type: UserProfileResponseDto,
    description: 'Профиль успешно обновлен',
  })
  @ApiResponse({
    status: 400,
    description: 'Ошибка валидации переданных значений',
  })
  update(@Req() req, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(req.user.id, updateUserDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me/wishes')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Получить список подарков текущего пользователя',
    operationId: 'UsersController_getOwnWishes',
  })
  @ApiResponse({ status: 200, description: 'Список подарков найден' })
  async getOwnWishes(@Req() req) {
    // В req.user попадают данные из JWT стратегии после валидации
    return this.wishesService.findAllByUserId(req.user.id);
  }

  @Post('find')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Найти пользователей по username или email' })
  @ApiResponse({
    status: 201,
    type: [UserProfileResponseDto],
  })
  async findMany(
    @Body() findUsersDto: FindUsersDto,
  ): Promise<UserProfileResponseDto[]> {
    return this.usersService.findMany(findUsersDto.query);
  }
}
