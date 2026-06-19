import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Wish } from './entities/wish.entity';
import { CreateWishDto } from './dto/create-wish.dto';

@Injectable()
export class WishesService {
  constructor(
    @InjectRepository(Wish)
    private wishesRepository: Repository<Wish>,
  ) {}

  async create(ownerId: number, createWishDto: CreateWishDto) {
    const wish = this.wishesRepository.create({
      ...createWishDto,
      owner: { id: ownerId },
      raised: 0,
      copied: 0,
    });

    return await this.wishesRepository.save(wish);
  }
}
