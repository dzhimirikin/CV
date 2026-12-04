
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
  filter.addEventListener("change", () => {

    const selectedYear = filter.value;

    rows.forEach(row => {
      const year = row.querySelector("td:first-child")
        ?.textContent.trim();

      row.hidden = (
        selectedYear !== "all" &&
        year !== selectedYear
      );
    });

  });

});
