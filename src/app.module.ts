import { Module } from '@nestjs/common';
import { AppController } from './app.controller';

import { CommentsModule } from './comments/comments.module';
import { EntriesModule } from './entries/entries.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [CommentsModule, EntriesModule, UsersModule],
  controllers: [AppController],
  components: [],
})
export class AppModule {}
