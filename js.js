let startDatum
let today
let calendarBody
let monthElement
let yearElement

const generateMonthlyCalendar = (startDatum) => {
  const maand = []
  const eersteDagInMaand = Temporal.PlainDate.from({year:startDatum.year, month:startDatum.month, day:1})

  // maak een array van 35 dagen, beginnend bij de eerste dag van de maand, maar teruggaand naar de vorige maand als de eerste dag van de maand niet op een maandag valt. Aanvullen tot 35 dagen wanneer de maand minder dan 35 dagen heeft, zodat er altijd 5 weken worden weergegeven.
  for(let dag = -(eersteDagInMaand.dayOfWeek - 1); dag <= (35-eersteDagInMaand.dayOfWeek); dag++) {
    maand.push(eersteDagInMaand.add({days: dag}))
  }

  return maand
}

const createTableDataCell = (date) => {
  const dataCell = document.createElement("td");
  // Voeg een class "disabled" toe aan de cellen die niet tot de huidige maand behoren,
  // zodat ze visueel kunnen worden onderscheiden van de cellen die wel tot de huidige maand behoren.
  if(date.month !== startDatum.month) {
    dataCell.classList.add("disabled")
  }
  if(date.equals(today)) {
    dataCell.classList.add("current-date")
  }
  
  dataCell.appendChild(document.createTextNode(date.day))

  return dataCell
}

const createWeekOfYearCell = (date) => {
  const dataCell = document.createElement("td");
  dataCell.appendChild(document.createTextNode(date.weekOfYear))

  return dataCell
}

const displayCurrentDate = (startDatum) => {
  monthElement.replaceChildren()
  yearElement.replaceChildren()
  monthElement.appendChild(document.createTextNode(startDatum.toLocaleString("en", {month: "long"})))
  yearElement.appendChild(document.createTextNode(startDatum.year))
}

const displayMonthCalendar = (startDatum) => {
  const monthData = generateMonthlyCalendar(startDatum)
  let tableRow = document.createElement("tr")
  const fragment = document.createDocumentFragment()

  displayCurrentDate(startDatum)
  // Clear existing calendar body
  calendarBody.replaceChildren()

  monthData.forEach((date,i) => {
    tableRow.appendChild(createTableDataCell(date))
    if((i+1) % 7 === 0) {
      tableRow.prepend(createWeekOfYearCell(date))
      fragment.appendChild(tableRow)
      tableRow = document.createElement("tr")
    }
  })

  calendarBody.appendChild(fragment)
}

document.addEventListener("DOMContentLoaded", () => {
  startDatum = Temporal.Now.plainDateISO()
  today = startDatum
  calendarBody = document.querySelector("#calendar-body")
  monthElement = document.querySelector(".calendar-header__month .month")
  yearElement = document.querySelector(".calendar-header__year .year")
  displayMonthCalendar(startDatum)
})
document.querySelector("#decrease-year").addEventListener("click", () => {
  startDatum = startDatum.subtract({years: 1})
  displayMonthCalendar(startDatum)
})
document.querySelector("#increase-year").addEventListener("click", () => {
  startDatum = startDatum.add({years: 1})
  displayMonthCalendar(startDatum)
})
document.querySelector("#decrease-month").addEventListener("click", () => {
  startDatum = startDatum.subtract({months: 1})
  displayMonthCalendar(startDatum)
})
document.querySelector("#increase-month").addEventListener("click", () => {
  startDatum = startDatum.add({months: 1})
  displayMonthCalendar(startDatum)
})
