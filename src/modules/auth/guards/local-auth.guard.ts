import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {
  handleRequest(err, user, info, context) {
    const request = context.switchToHttp().getRequest();
    const { username, password } = request.body;

    if (!username || !password) {
      throw new BadRequestException({
        message: 'Некорректные данные',
        errors: ['Имя пользователя обязательно', 'Пароль обязателен'],
      });
    }

    if (err || !user) {
      throw err || new UnauthorizedException('Неверный username или пароль');
    }

    return user;
  }
}
