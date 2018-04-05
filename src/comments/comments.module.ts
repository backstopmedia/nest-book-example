import { Module } from '@nestjs/common';

import { CommentsController } from './comments.controller';

@Module({
  modules: [],
  controllers: [CommentsController],
  components: [],
  exports: [],
})
export class CommentsModule {}
