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

describe('roundYear', () => {
  test('should return the provided number to the nearest hundredth', () => {
    const conversion = new TimeConversion(10);
    expect(conversion.roundYear(32.831)).toEqual(32.83);
  });
});

describe('getMercuryYears', () => {
  test('should return the number provided divided by 0.24 rounded to the nearest hundredth', () => {
    const conversion = new TimeConversion(10);
    expect(conversion.getMercuryYears(10)).toEqual(41.67);
  });
});

describe('getVenusYears', () => {
  test('should return the number provided rounded to the nearest hundredth', () => {
    const conversion = new TimeConversion(10);
    expect(conversion.getVenusYears(10)).toEqual(16.13);
  });
});

describe('getMarsYears', () => {
  test('should return the number provided divided by 1.88 rounded to the nearest hundredth', () => {
    const conversion = new TimeConversion(10);
    expect(conversion.getMarsYears(10)).toEqual(5.32);
  });
});

describe('getJupiterYears', () => {
  test('should return the number provided divided by 11.86 rounded to the nearest hundredth', () => {
    const conversion = new TimeConversion(10);
    expect(conversion.getJupiterYears(10)).toEqual(0.84);
  });
});