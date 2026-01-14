class TimeConversion {
  constructor(age) {
    this.age = age;
  }
  roundYear(year) {
    return Math.round(year * 100) / 100;
  }
  getYearDifference(targetYear) {
    let yearDifference = this.age - targetYear;
    if (yearDifference < 0) {
      yearDifference = targetYear - this.age;
    }
    return yearDifference;
  }
  getMercuryYears(years) {
    return this.roundYear(years / 0.24);
  }
  getVenusYears(years) {
    return this.roundYear(years / 0.62);
  }
  getMarsYears(years) {
    return this.roundYear(years / 1.88);
  }
  getJupiterYears(years) {
    return this.roundYear(years / 11.86);
  }
}

export default TimeConversion;