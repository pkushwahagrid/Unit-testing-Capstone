import { validateUserName } from 'tasks/task1/index';
import { fetchIsUserNameAvailable } from 'tasks/task1/fetchIsUserNameValid';

jest.mock('tasks/task1/fetchIsUserNameValid', () => ({
  fetchIsUserNameAvailable: jest.fn(),
}));

const mockedFetchIsUserNameAvailable = jest.mocked(fetchIsUserNameAvailable);

describe('task1', () => {
  beforeEach(() => {
    mockedFetchIsUserNameAvailable.mockReset();
  });

  it('returns false if name has length less than 3 symbols', async () => {
    expect(await validateUserName('ab')).toBe(false);
    expect(mockedFetchIsUserNameAvailable).not.toHaveBeenCalled();
  });

  it('returns false if name contains non-alphanumeric symbols', async () => {
    expect(await validateUserName('user name')).toBe(false);
    expect(await validateUserName('user-name')).toBe(false);
    expect(await validateUserName('user_name')).toBe(false);
    expect(mockedFetchIsUserNameAvailable).not.toHaveBeenCalled();
  });

  it('returns false if name starts with a number', async () => {
    expect(await validateUserName('1user')).toBe(false);
    expect(await validateUserName('2ab')).toBe(false);
    expect(mockedFetchIsUserNameAvailable).not.toHaveBeenCalled();
  });

  it('returns true when name is valid and available', async () => {
    mockedFetchIsUserNameAvailable.mockResolvedValue(true);
    expect(await validateUserName('abc')).toBe(true);
    expect(mockedFetchIsUserNameAvailable).toHaveBeenCalledWith('abc');
  });

  it('returns false when name is valid but not available', async () => {
    mockedFetchIsUserNameAvailable.mockResolvedValue(false);
    expect(await validateUserName('valid')).toBe(false);
    expect(mockedFetchIsUserNameAvailable).toHaveBeenCalledWith('valid');
  });

  it('returns false when fetchIsUserNameAvailable throws', async () => {
    mockedFetchIsUserNameAvailable.mockRejectedValue(new Error('Network error'));
    expect(await validateUserName('valid')).toBe(false);
  });

  it('returns false when fetchIsUserNameAvailable throws synchronously', async () => {
    mockedFetchIsUserNameAvailable.mockImplementation(() => {
      throw new Error('Sync error');
    });
    expect(await validateUserName('valid')).toBe(false);
  });
});
