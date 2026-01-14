import TimeConversion from './../src/time-conversion.js';

describe('TimeConversion', () => {
  test('should create a conversion object with the provided age', () => {
    const conversion = new TimeConversion(10);
    expect(conversion.age).toEqual(10);
  });
});

describe('getYearDifference', () => {
  test('should return the provided age minus the provided year', () => {
    const conversion = new TimeConversion(10);
    expect(conversion.getYearDifference(5)).toEqual(5);
  });
  test('should return the provided year minus the provided age if the provided year is higher than the provided age', () => {
    const conversion = new TimeConversion(10);
    expect(conversion.getYearDifference(15)).toEqual(5);
  });
});