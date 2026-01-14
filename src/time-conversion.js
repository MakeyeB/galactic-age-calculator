class TimeConversion {
  constructor(age) {
    this.age = age;
  }
  getYearDifference(targetYear) {
    let yearDifference = this.age - targetYear;
    return yearDifference;
  }
}

export default TimeConversion;