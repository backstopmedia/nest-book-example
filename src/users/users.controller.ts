import { Controller, Get } from '@nestjs/common';

import { User } from './user.interface';

@Controller('users')
export class UsersController {
  @Get()
  findAll(): Array<User> {
    return [];
  }
}
