let kalenderDatum;
let today;
let calendarBody;
let monthElement;
let yearElement;
let fullDateTimeElement;
const afspraken = JSON.parse(localStorage.getItem("afspraken") || "[]");

/**
 *
 * @param {*} kalenderDatum bereken maandagen voor deze datum
 * @returns
 */
const generateMonthlyCalendar = (kalenderDatum) => {
  const maand = [];
  const eersteDagInMaand = Temporal.PlainDate.from({
    year: kalenderDatum.year,
    month: kalenderDatum.month,
    day: 1,
  });

  // maak een array van 35 dagen, beginnend bij de eerste dag van de maand, maar teruggaand naar de vorige maand als de eerste dag van de maand niet op een maandag valt. Aanvullen tot 35 dagen wanneer de maand minder dan 35 dagen heeft, zodat er altijd 5 weken worden weergegeven.
  for (
    let dag = -(eersteDagInMaand.dayOfWeek - 1);
    dag <= 35 - eersteDagInMaand.dayOfWeek;
    dag++
  ) {
    maand.push(eersteDagInMaand.add({ days: dag }));
  }

  return maand;
};

const createTableDataCell = (date, afspraak) => {
  const dataCell = document.createElement("td");
  // Voeg een class "disabled" toe aan de cellen die niet tot de huidige maand behoren,
  // zodat ze visueel kunnen worden onderscheiden van de cellen die wel tot de huidige maand behoren.
  if (date.month !== kalenderDatum.month) {
    dataCell.classList.add("disabled");
  }

  if (Temporal.PlainDate.compare(date, today) === 0) {
    dataCell.classList.add("current-date");
  }
  if (afspraak) {
    dataCell.setAttribute("title", afspraak.titel);
    dataCell.classList.add("has-appointment");
    dataCell.setAttribute("data-id", afspraak.id);
  }
  dataCell.setAttribute("data-date", date.toString());
  dataCell.appendChild(document.createTextNode(date.day));

  return dataCell;
};

const createWeekOfYearCell = (date) => {
  const dataCell = document.createElement("td");
  dataCell.appendChild(document.createTextNode(date.weekOfYear));

  return dataCell;
};

const displayCurrentDate = (kalenderDatum) => {
  monthElement.replaceChildren();
  yearElement.replaceChildren();
  fullDateTimeElement.replaceChildren();
  monthElement.appendChild(
    document.createTextNode(
      kalenderDatum.toLocaleString("en", { month: "long" }),
    ),
  );
  yearElement.appendChild(document.createTextNode(kalenderDatum.year));
  fullDateTimeElement.appendChild(
    document.createTextNode(
      kalenderDatum.toLocaleString("en", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    ),
  );
};

const displayMonthCalendar = (kalenderDatum) => {
  const monthData = generateMonthlyCalendar(kalenderDatum);
  let tableRow = document.createElement("tr");
  const fragment = document.createDocumentFragment();

  displayCurrentDate(kalenderDatum);
  // Clear existing calendar body
  calendarBody.replaceChildren();

  monthData.forEach((date, i) => {
    const afspraak = afspraken.find(
      (afspraak) => afspraak.datum === date.toString(),
    );

    const tableDataCell = createTableDataCell(date, afspraak);
    tableRow.appendChild(tableDataCell);
    if ((i + 1) % 7 === 0) {
      tableRow.prepend(createWeekOfYearCell(date));
      fragment.appendChild(tableRow);
      tableRow = document.createElement("tr");
    }
  });

  calendarBody.appendChild(fragment);
};

document.addEventListener("DOMContentLoaded", () => {
  kalenderDatum = Temporal.Now.plainDateISO();
  today = kalenderDatum;
  calendarBody = document.querySelector("#calendar-body");
  monthElement = document.querySelector(".calendar-header__month .month");
  yearElement = document.querySelector(".calendar-header__year .year");
  fullDateTimeElement = document.querySelector(
    ".calendar-header__full-datetime",
  );
  displayMonthCalendar(kalenderDatum);
});
document.querySelector("#decrease-year").addEventListener("click", () => {
  kalenderDatum = kalenderDatum.subtract({ years: 1 });
  displayMonthCalendar(kalenderDatum);
});
document.querySelector("#increase-year").addEventListener("click", () => {
  kalenderDatum = kalenderDatum.add({ years: 1 });
  displayMonthCalendar(kalenderDatum);
});
document.querySelector("#decrease-month").addEventListener("click", () => {
  kalenderDatum = kalenderDatum.subtract({ months: 1 });
  displayMonthCalendar(kalenderDatum);
});
document.querySelector("#increase-month").addEventListener("click", () => {
  kalenderDatum = kalenderDatum.add({ months: 1 });
  displayMonthCalendar(kalenderDatum);
});
document.querySelector(".calendar-body").addEventListener("click", (event) => {
  const td = event.target.closest("td");
  if (td) {
    location.href = `./paginas/afspraak/afspraak.html?datum=${td.dataset.date}${td.dataset.id ? "&id=" + td.dataset.id : ""}`;
  }
});
