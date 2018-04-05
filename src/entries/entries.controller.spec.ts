import { EntriesController } from './entries.controller';

describe('EntriesController', () => {
  let entriesController: EntriesController;

  beforeEach(() => {
    entriesController = new EntriesController();
  });

  test('sanity check', () => {
    expect(true).toBe(true);
  });

  test('should return a defined value', () => {
    expect(entriesController.findAll()).toBeDefined();
  });
});
