class TimeConversion {
  constructor(age) {
    this.age = age;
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