import { getUtcStringDate } from 'tasks/task3';
import { setupMockDate, MockDateSetup } from './testUtils';

describe('task3', () => {
  let mockDate: MockDateSetup;

  beforeEach(() => {
    mockDate = setupMockDate();
  });

  afterEach(() => {
    mockDate.reset();
  });

  it('returns current date in UTC ISO8601 format when called without arguments', () => {
    mockDate.set({ isoDate: '2019-03-05T14:08:07.673Z' });
    const result = getUtcStringDate();
    expect(result).toBe('2019-03-05T14:08:07.673Z');
  });

  it('returns UTC string for date passed as argument', () => {
    const date = new Date('2007-01-31T23:15:00.000Z');
    const result = getUtcStringDate(date);
    expect(result).toBe('2007-01-31T23:15:00.000Z');
  });

  it('handles dates from different time zones correctly', () => {
    mockDate.set({ offset: 60 }); // UTC+1: 15:08 local = 14:08 UTC
    const TZDate = globalThis.Date as new (
      ...args: number[]
    ) => { getTime(): number };
    const date = new TZDate(2019, 2, 5, 15, 8, 7, 673);
    const result = getUtcStringDate(date as unknown as Date);
    expect(result).toBe('2019-03-05T14:08:07.673Z');
  });
});
