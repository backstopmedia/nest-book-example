import { Controller, Get } from '@nestjs/common';

import { Entry } from './entry.interface';

@Controller('entries')
export class EntriesController {
  @Get()
  findAll(): Array<Entry> {
    return [];
  }
}
