import TimeConversion from "./time-conversion";
import "./css/styles.css";

window.addEventListener("load", function() {
  const ageInput = this.document.getElementById("age-input");
  const userAgeInput = this.document.getElementById("user-age");
  const submitAge = this.document.getElementById("submit-age");
  const mainSpan = this.document.getElementById("main");
  const targetAgeInput = this.document.getElementById("target-age");
  const submitTarget = this.document.getElementById("submit-target");
  const output = this.document.getElementById("output");
  let conversionObj;
  submitAge.addEventListener("click", function() {
    const providedAge = userAgeInput.value;
    if (providedAge <= 0) {
      return;
    }
    conversionObj = new TimeConversion(providedAge);
    document.getElementById("planets-label").innerText = "You are...\n" + conversionObj.getMercuryYears(providedAge) + " in Mercury years\n" + conversionObj.getVenusYears(providedAge) + " in Venus years\n" + conversionObj.roundYear(providedAge) + " in Earth years\n" + conversionObj.getMarsYears(providedAge) + " in Mars years\nAnd " + conversionObj.getJupiterYears(providedAge) + " in Jupiter years.";
    ageInput.classList.add("hidden");
    mainSpan.classList.remove("hidden");
  });
  submitTarget.addEventListener("click", function() {
    const targetAge = targetAgeInput.value;
    if (!targetAge || targetAge < 0 || targetAge === conversionObj.age) {
      output.innerText = "Input a valid age!";
      return;
    }
    const ageDifference = conversionObj.getYearDifference(targetAge);
    let preText = "It will take";
    let aftText = "For you to become " + conversionObj.roundYear(targetAge) + ".";
    if (Math.sign(targetAge - conversionObj.age) === -1) {
      preText = "It has been";
      aftText = "Since you were " + conversionObj.roundYear(targetAge) + ".";
    }
    output.innerText = preText + "\n" + conversionObj.getMercuryYears(ageDifference) + " in Mercury years\n" + conversionObj.getVenusYears(ageDifference) + " in Venus years\n" + conversionObj.roundYear(ageDifference) + " in Earth years\n" + conversionObj.getMarsYears(ageDifference) + " in Mars years\n" + conversionObj.getJupiterYears(ageDifference) + " in Jupiter years\n" + aftText;
  });
});