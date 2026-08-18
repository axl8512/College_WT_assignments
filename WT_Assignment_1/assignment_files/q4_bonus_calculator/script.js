function calculateTotal(scores) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total = total + scores[i];
  }
  return total;
}

function calculateAverage(total) {
  return total / 5;
}

function calculateTier(average) {
  if (average >= 90) {
    return "Outstanding";
  } else if (average >= 80) {
    return "Excellent";
  } else if (average >= 70) {
    return "Good";
  } else if (average >= 60) {
    return "Satisfactory";
  } else if (average >= 50) {
    return "Needs Improvement";
  } else {
    return "Unsatisfactory";
  }
}

function checkEligibility(scores) {
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] < 40) {
      return "Not Eligible";
    }
  }
  return "Eligible";
}

function calculateBonusAmount(average, eligibility) {
  if (eligibility == "Not Eligible") {
    return 0;
  }
  const baseBonus = 40000;
  return Math.round(baseBonus * (average / 100));
}

function calculateBonus() {
  let empName = document.getElementById("empName").value;
  let empId = document.getElementById("empId").value;
  let scores = [];
  let error = document.getElementById("error");

  if (empName == "" || empId == "") {
    error.innerHTML = "Please enter employee name and ID.";
    return;
  }

  for (let i = 1; i <= 5; i++) {
    let score = Number(document.getElementById("score" + i).value);
    if (score < 0 || score > 100 || document.getElementById("score" + i).value == "") {
      error.innerHTML = "Please enter valid scores between 0 and 100.";
      return;
    }
    scores.push(score);
  }

  error.innerHTML = "";

  let total = calculateTotal(scores);
  let average = calculateAverage(total);
  let tier = calculateTier(average);
  let status = checkEligibility(scores);
  let bonusAmount = calculateBonusAmount(average, status);

  document.getElementById("resultName").innerHTML = empName;
  document.getElementById("resultId").innerHTML = empId;
  document.getElementById("total").innerHTML = total;
  document.getElementById("average").innerHTML = average.toFixed(2);
  document.getElementById("tier").innerHTML = tier;
  document.getElementById("status").innerHTML = status;
  document.getElementById("bonusAmount").innerHTML = "&#8377;" + bonusAmount;
  document.getElementById("result").style.display = "block";

  if (status == "Not Eligible") {
    document.getElementById("status").style.color = "#d32f2f";
  } else {
    document.getElementById("status").style.color = "#198754";
  }
}

function resetForm() {
  document.getElementById("empName").value = "";
  document.getElementById("empId").value = "";
  for (let i = 1; i <= 5; i++) {
    document.getElementById("score" + i).value = "";
  }
  document.getElementById("error").innerHTML = "";
  document.getElementById("result").style.display = "none";
}
