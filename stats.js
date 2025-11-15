// Weekly data
const calorieData = [220, 290, 350, 300, 406, 280, 240];
const stepsData   = [4300, 5200, 6100, 5800, 7120, 6500, 4800];

const calCtx   = document.getElementById("calorieGraph");
const stepsCtx = document.getElementById("stepsGraph");
const totalEl  = document.getElementById("caloriesTotal");
const stepsEl  = document.getElementById("stepsToday");

// Total calories this week
const totalCalories = calorieData.reduce((a, b) => a + b, 0);
if (totalEl) {
  totalEl.textContent = `${totalCalories} kcal (this week)`;
}

// Steps today (fake synced from health app or from localStorage)
const storedSteps = localStorage.getItem("stepsToday");
const todaySteps = storedSteps ? Number(storedSteps) : stepsData[4]; // e.g. Friday
if (stepsEl) {
  stepsEl.textContent = todaySteps.toLocaleString();
}

// Create calories chart
let calorieChart = null;
if (calCtx) {
  calorieChart = new Chart(calCtx, {
    type: "line",
    data: {
      labels: ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun"],
      datasets: [{
        label: "Calories",
        data: calorieData,
        borderColor: "#fff3a2",
        borderWidth: 3,
        pointBackgroundColor: "#fff3a2",
        tension: 0.4
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        y: { display: false },
        x: { display: false }
      }
    }
  });
}

// Create steps chart (same style)
let stepsChart = null;
if (stepsCtx) {
  stepsChart = new Chart(stepsCtx, {
    type: "line",
    data: {
      labels: ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun"],
      datasets: [{
        label: "Steps",
        data: stepsData,
        borderColor: "#8cf0ff",
        borderWidth: 3,
        pointBackgroundColor: "#8cf0ff",
        tension: 0.4
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        y: { display: false },
        x: { display: false }
      }
    }
  });
}

// Day selector controls both charts' highlight
const daySpans = document.querySelectorAll(".day-selector span");

daySpans.forEach((span, idx) => {
  span.addEventListener("click", () => {
    document.querySelector(".day-selector .active")?.classList.remove("active");
    span.classList.add("active");

    if (calorieChart) {
      calorieChart.setActiveElements([{ datasetIndex: 0, index: idx }]);
      calorieChart.tooltip.setActiveElements([{ datasetIndex: 0, index: idx }]);
      calorieChart.update();
    }

    if (stepsChart) {
      stepsChart.setActiveElements([{ datasetIndex: 0, index: idx }]);
      stepsChart.tooltip.setActiveElements([{ datasetIndex: 0, index: idx }]);
      stepsChart.update();
    }
  });
});
