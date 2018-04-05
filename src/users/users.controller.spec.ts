import { UsersController } from './users.controller';

describe('UsersController', () => {
  let usersController: UsersController;

  beforeEach(() => {
    usersController = new UsersController();
  });

  test('sanity check', () => {
    expect(true).toBe(true);
  });

  test('should return a defined value', () => {
    expect(usersController.findAll()).toBeDefined();
  });
});
