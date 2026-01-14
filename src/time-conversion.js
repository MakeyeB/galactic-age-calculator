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
}

export default TimeConversion;