import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Wish } from './entities/wish.entity';
import { CreateWishDto } from './dto/create-wish.dto';
import { UpdateWishDto } from './dto/update-wish.dto';

@Injectable()
export class WishesService {
  constructor(
    @InjectRepository(Wish)
    private wishRepository: Repository<Wish>,
  ) {}

  async create(ownerId: number, createWishDto: CreateWishDto) {
    const wish = this.wishRepository.create({
      ...createWishDto,
      owner: { id: ownerId },
      raised: 0,
      copied: 0,
    });

    return await this.wishRepository.save(wish);
  }

  async updateWish(
    wishId: number,
    updateWishDto: UpdateWishDto,
    userId: number,
  ) {
    const wish = await this.wishRepository.findOne({
      where: { id: wishId },
      relations: ['owner', 'offers'],
    });

    if (!wish) {
      throw new NotFoundException('Подарок не найден');
    }

    // Проверка прав доступа: только владелец может править свой вишлист
    if (wish.owner.id !== userId) {
      throw new ForbiddenException(
        'Вы можете редактировать только свои подарки',
      );
    }

    // Бизнес-логика: если на подарок уже скинулись (raised > 0), менять цену нельзя
    if (updateWishDto.price !== undefined && wish.raised > 0) {
      throw new ForbiddenException(
        'Нельзя изменять стоимость подарка, если уже есть желающие скинуться',
      );
    }

    return await this.wishRepository.save({
      ...wish,
      ...updateWishDto,
    });
  }

  async findAllByUserId(userId: number): Promise<Wish[]> {
    return this.wishRepository.find({
      where: { owner: { id: userId } },
      relations: ['owner'],
    });
  }
}
