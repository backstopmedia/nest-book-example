import { CommentsController } from './comments.controller';

describe('CommentsController', () => {
  let commentsController: CommentsController;

  beforeEach(() => {
    commentsController = new CommentsController();
  });

  test('sanity check', () => {
    expect(true).toBe(true);
  });

  test('should return a defined value', () => {
    expect(commentsController.findAll()).toBeDefined();
  });
});
