// =======================
// Dashboard.js (Django-adapted, clean version)
// =======================

// Data injected from Django template (see dashboard.html <script> block)
const moods = window.moodsData || [
  { day: "Mon", mood: "😊" },
  { day: "Tue", mood: "😐" },
  { day: "Wed", mood: "😔" },
  { day: "Thu", mood: "😊" },
  { day: "Fri", mood: "😁" },
  { day: "Sat", mood: "😐" },
  { day: "Sun", mood: "😃" },
];

const moodScores = window.moodScores || [4, 3, 2, 4, 5, 3, 4];

// =======================
// Mood Timeline Rendering
// =======================
const moodTimeline = document.getElementById("moodTimeline");
if (moodTimeline && moods.length) {
  moods.forEach((entry) => {
    const moodDiv = document.createElement("div");
    moodDiv.className = "mood-day";
    moodDiv.title = entry.day;
    moodDiv.innerText = entry.mood;
    moodTimeline.appendChild(moodDiv);
  });
}

// =======================
// Mood Trend Chart
// =======================
const ctx = document.getElementById("trendChart");
if (ctx && moods.length && moodScores.length) {
  new Chart(ctx.getContext("2d"), {
    type: "line",
    data: {
      labels: moods.map((m) => m.day),
      datasets: [
        {
          label: "Mood Trend",
          data: moodScores,
          backgroundColor: "rgba(22,157,153,0.2)",
          borderColor: "#169d99",
          borderWidth: 3,
          pointRadius: 5,
          tension: 0.3, // smooth curve
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        x: {
          ticks: {
            color: "#222",
            font: { weight: "bold", size: 16 },
          },
        },
        y: {
          min: 1,
          max: 5,
          ticks: { stepSize: 1 },
        },
      },
      plugins: {
        legend: {
          labels: {
            color: "#222",
            font: { weight: "bold", size: 14 },
          },
        },
      },
    },
  });
}

// =======================
// Navigation Stub
// =======================
function goTo(section) {
  alert("Navigate to: " + section);
}
