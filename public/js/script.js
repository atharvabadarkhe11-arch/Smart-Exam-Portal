document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-filter-table]").forEach(function (input) {
    var table = document.querySelector(input.getAttribute("data-filter-table"));
    if (!table) return;

    input.addEventListener("input", function () {
      var query = input.value.trim().toLowerCase();
      table.querySelectorAll("tbody tr").forEach(function (row) {
        row.style.display = row.textContent.toLowerCase().includes(query) ? "" : "none";
      });
    });
  });

  document.querySelectorAll("[data-filter-cards]").forEach(function (input) {
    var container = document.querySelector(input.getAttribute("data-filter-cards"));
    if (!container) return;

    input.addEventListener("input", function () {
      var query = input.value.trim().toLowerCase();
      container.querySelectorAll(".course-card, .quick-card").forEach(function (card) {
        card.style.display = card.textContent.toLowerCase().includes(query) ? "" : "none";
      });
    });
  });

  document.querySelectorAll(".print-action").forEach(function (button) {
    button.addEventListener("click", function () {
      window.print();
    });
  });
});
