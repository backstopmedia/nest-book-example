import { Module } from '@nestjs/common';

import { UsersController } from './users.controller';

@Module({
  modules: [],
  controllers: [UsersController],
  components: [],
  exports: [],
})
export class UsersModule {}
