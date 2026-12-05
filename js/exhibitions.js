
/* ============================================================
   EXHIBITIONS — YEAR FILTER
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  const section = document.getElementById("exhibitions");
  if (!section) return;

  const filter = section.querySelector("#exhibitionYearFilter");
  const rows = section.querySelectorAll(
    ".exhibitions-table tbody tr"
  );

  const count = section.querySelector("#exhibitions-count");

  // Обновление счётчика
  function updateCount() {
    const visible = [...rows].filter(row => !row.hidden).length;

    if (count) {
      count.textContent = `${visible}/${rows.length}`;
    }
  }

  if (!filter || !rows.length) return;

  // Собираем годы из первого столбца
  const years = [...new Set(
    [...rows]
      .map(row =>
        row.querySelector("td:first-child")?.textContent.trim()
      )
      .filter(year => /^\d{4}$/.test(year))
  )].sort((a, b) => Number(b) - Number(a));

  // Добавляем годы после пункта "Все"
  years.forEach(year => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    filter.appendChild(option);
  });

// Фильтрация
function applyFilter() {

  const selectedYear = filter.value;

  rows.forEach(row => {
    const year = row.querySelector("td:first-child")
      ?.textContent.trim();

    row.hidden = (
      selectedYear !== "all" &&
      year !== selectedYear
    );
  });

  updateCount();
}

filter.addEventListener("change", applyFilter);

// Первоначальное применение фильтра
applyFilter();

});
