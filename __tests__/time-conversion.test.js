import TimeConversion from './../src/time-conversion.js';

describe('TimeConversion', () => {
  test('should create a conversion object with the provided age', () => {
    const conversion = new TimeConversion(10);
    expect(conversion.age).toEqual(10);
  });
});