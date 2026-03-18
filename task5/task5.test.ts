import { GlobalCounter } from 'tasks/task5';

describe('GlobalCounter', () => {
  it('has initial value 0', () => {
    jest.isolateModules(() => {
      const { GlobalCounter: Counter } = require('tasks/task5');
      expect(Counter.getValue()).toBe(0);
    });
  });

  it('increments counter', () => {
    jest.isolateModules(() => {
      const { GlobalCounter: Counter } = require('tasks/task5');
      Counter.increment();
      expect(Counter.getValue()).toBe(1);
    });
  });

  it('decrements value', () => {
    jest.isolateModules(() => {
      const { GlobalCounter: Counter } = require('tasks/task5');
      Counter.decrement();
      expect(Counter.getValue()).toBe(-1);
    });
  });

  it('multiplies counter', () => {
    jest.isolateModules(() => {
      const { GlobalCounter: Counter } = require('tasks/task5');
      Counter.increment();
      Counter.increment();
      Counter.multiply(3);
      expect(Counter.getValue()).toBe(6);
    });
  });
});
