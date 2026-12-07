
// ======================================
// INSIGHT — BUSINESS DASHBOARD
// ======================================


// 1. INTERACTIVE REVENUE CHART

const revenueCanvas = document.getElementById("revenueChart");

if (revenueCanvas && typeof Chart !== "undefined") {

  new Chart(revenueCanvas, {
    type: "bar",

    data: {
      labels: [
        "Jan", "Feb", "Mar", "Apr",
        "May", "Jun", "Jul", "Aug",
        "Sep", "Oct", "Nov", "Dec"
      ],

      datasets: [{
        label: "Revenue",
        data: [
          420000, 550000, 480000, 670000,
          590000, 750000, 640000, 820000,
          720000, 880000, 780000, 960000
        ],

        backgroundColor: [
          "#a17a43", "#a17a43", "#a17a43",
          "#a17a43", "#a17a43", "#a17a43",
          "#a17a43", "#a17a43", "#a17a43",
          "#a17a43", "#a17a43", "#e0c18a"
        ],

        hoverBackgroundColor: "#f0d59d",
        borderRadius: 5,
        borderSkipped: false,
        maxBarThickness: 28
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false
        },

        tooltip: {
          backgroundColor: "#202631",
          titleColor: "#d5b477",
          bodyColor: "#f3f1ec",
          borderColor: "#3a414d",
          borderWidth: 1,
          padding: 12,

          callbacks: {
            label: function(context) {
              return " Revenue: ₹" +
                context.parsed.y.toLocaleString("en-IN");
            }
          }
        }
      },

      scales: {
        x: {
          grid: {
            display: false
          },

          ticks: {
            color: "#9299a7",
            font: {
              family: "DM Sans",
              size: 10
            }
          },

          border: {
            color: "#252b36"
          }
        },

        y: {
          beginAtZero: true,

          ticks: {
            color: "#9299a7",
            font: {
              family: "DM Sans",
              size: 9
            },

            callback: function(value) {
              return "₹" + (value / 100000) + "L";
            }
          },

          grid: {
            color: "rgba(255,255,255,0.06)"
          },

          border: {
            display: false
          }
        }
      }
    }
  });

}


// 2. INTERACTIVE SALES DOUGHNUT CHART

const salesCanvas = document.getElementById("salesChart");

if (salesCanvas && typeof Chart !== "undefined") {

  new Chart(salesCanvas, {
    type: "doughnut",

    data: {
      labels: [
        "Electronics",
        "Fashion",
        "Lifestyle",
        "Others"
      ],

      datasets: [{
        data: [42, 28, 18, 12],

        backgroundColor: [
          "#d5b477",
          "#6c9de8",
          "#55c69a",
          "#59606c"
        ],

        hoverBackgroundColor: [
          "#f0d59d",
          "#8bb4f5",
          "#78dfb5",
          "#777f8d"
        ],

        borderColor: "#151922",
        borderWidth: 4,
        hoverOffset: 8
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "70%",

      plugins: {
        legend: {
          display: false
        },

        tooltip: {
          backgroundColor: "#202631",
          titleColor: "#d5b477",
          bodyColor: "#f3f1ec",
          borderColor: "#3a414d",
          borderWidth: 1,
          padding: 12,

          callbacks: {
            label: function(context) {
              return " " + context.label + ": " +
                context.parsed + "%";
            }
          }
        }
      }
    }
  });

}


// 3. ORDER SEARCH

const orderSearch = document.getElementById("orderSearch");
const ordersTable = document.getElementById("ordersTable");

if (orderSearch && ordersTable) {

  orderSearch.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();
    const rows = ordersTable.querySelectorAll("tr");

    rows.forEach(row => {
      const rowText = row.textContent.toLowerCase();

      row.style.display =
        rowText.includes(searchValue) ? "" : "none";
    });

  });

}


// 4. EXPORT ORDERS TO CSV

const exportButton = document.getElementById("exportButton");

if (exportButton && ordersTable) {

  exportButton.addEventListener("click", function () {

    const rows = [
      ["Order ID", "Customer", "Date", "Product", "Amount", "Status"]
    ];

    ordersTable.querySelectorAll("tr").forEach(row => {

      if (row.style.display === "none") return;

      const cells = Array.from(row.querySelectorAll("td"));

      rows.push(
        cells.map(cell => cell.textContent.trim())
      );

    });

    if (rows.length === 1) {
      alert("No orders available to export.");
      return;
    }

    const csvContent = rows
      .map(row =>
        row.map(value =>
          `"${value.replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "insight-orders.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

  });

}


// 5. DATE BUTTON

const dateButton = document.getElementById("dateButton");

if (dateButton) {

  dateButton.addEventListener("click", function () {

    alert(
      "This dashboard currently displays the December 2026 sample report."
    );

  });

}


// 6. SIDEBAR ACTIVE NAVIGATION

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

  link.addEventListener("click", function () {

    navLinks.forEach(item =>
      item.classList.remove("active")
    );

    this.classList.add("active");

  });

});


// 7. DASHBOARD INITIALIZATION

console.log("INSIGHT Business Dashboard loaded successfully.");
