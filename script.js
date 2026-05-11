// script.js

// Dummy Data

const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

const salesData = [12000, 19000, 15000, 22000, 28000, 25000, 30000, 35000, 32000, 40000, 42000, 48000];

const revenueData = [10000, 15000, 18000, 16000, 25000, 28000, 35000, 30000, 42000, 45000, 50000, 55000];

// BAR CHART

new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: months,
        datasets: [{
            label: "Sales",
            data: salesData,
            backgroundColor: "#2563eb",
            borderRadius: 8
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        }
    }
});

// LINE CHART

new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
        labels: months,
        datasets: [{
            label: "Revenue",
            data: revenueData,
            borderColor: "#10b981",
            backgroundColor: "rgba(16,185,129,0.2)",
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true
    }
});

// PIE CHART

new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
        labels: ["Electronics", "Fashion", "Home", "Sports", "Books"],
        datasets: [{
            data: [35, 25, 15, 15, 10],
            backgroundColor: [
                "#2563eb",
                "#10b981",
                "#f59e0b",
                "#ef4444",
                "#8b5cf6"
            ]
        }]
    },
    options: {
        responsive: true
    }
});

// DOUGHNUT CHART

new Chart(document.getElementById("doughnutChart"), {
    type: "doughnut",
    data: {
        labels: ["North", "South", "East", "West"],
        datasets: [{
            data: [30, 25, 20, 25],
            backgroundColor: [
                "#3b82f6",
                "#14b8a6",
                "#f97316",
                "#ec4899"
            ]
        }]
    },
    options: {
        responsive: true
    }
});

// RADAR CHART

new Chart(document.getElementById("radarChart"), {
    type: "radar",
    data: {
        labels: [
            "Q1", "Q2", "Q3", "Q4"
        ],
        datasets: [{
            label: "2025 Performance",
            data: [75, 90, 85, 100],
            backgroundColor: "rgba(37,99,235,0.2)",
            borderColor: "#2563eb",
            pointBackgroundColor: "#2563eb"
        }]
    },
    options: {
        responsive: true,
        scales: {
            r: {
                suggestedMin: 0,
                suggestedMax: 100
            }
        }
    }
});