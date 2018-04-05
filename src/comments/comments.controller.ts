import { Controller, Get } from '@nestjs/common';

import { Comment } from './comment.interface';

@Controller('comments')
export class CommentsController {
  @Get()
  findAll(): Array<Comment> {
    return [];
  }
}
