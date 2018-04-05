import { Module } from '@nestjs/common';

import { EntriesController } from './entries.controller';

@Module({
  modules: [],
  controllers: [EntriesController],
  components: [],
  exports: [],
})
export class EntriesModule {}
