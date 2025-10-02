import orderByProps from '../orderByProps.js';

describe('orderByProps', () => {
  test('sort with order and then alphabetical', () => {
    const obj = {
      name: 'мечник',
      health: 10,
      level: 2,
      attack: 80,
      defence: 40,
    };
    const order = ['name', 'level'];
    const result = orderByProps(obj, order);
    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ]);
  });

  test('order contains unknown key', () => {
    const obj = { b: 2, a: 1, c: 3 };
    const order = ['x', 'b'];
    const result = orderByProps(obj, order);
    expect(result).toEqual([
      { key: 'b', value: 2 },
      { key: 'a', value: 1 },
      { key: 'c', value: 3 },
    ]);
  });

  test('empty order sorts all alphabetically', () => {
    const obj = { b: 2, a: 1 };
    const order = [];
    const result = orderByProps(obj, order);
    expect(result).toEqual([
      { key: 'a', value: 1 },
      { key: 'b', value: 2 },
    ]);
  });
});
