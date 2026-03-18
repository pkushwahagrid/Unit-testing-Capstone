import { ApiService, UserService, User } from './index';

/** Manual stub class for ApiService - no mocks, no jest.fn() */
class StubApiService implements ApiService {
  constructor(private readonly user: User) {}

  async fetchUser(_userId: string): Promise<User> {
    return this.user;
  }
}

describe('UserService - getUserName', () => {
  it('should return full name from stubbed ApiService', async () => {
    const stubApi = new StubApiService({
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
    });
    const userService = new UserService(stubApi);
    const result = await userService.getUserName('1');
    expect(result).toBe('John Doe');
  });

  it('should handle different userIds correctly', async () => {
    const stubApi = new StubApiService({
      id: '42',
      firstName: 'Jane',
      lastName: 'Smith',
    });
    const userService = new UserService(stubApi);
    const result = await userService.getUserName('42');
    expect(result).toBe('Jane Smith');
  });
});
