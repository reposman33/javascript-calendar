var startDatum

const generateMonthlyCalendar = (startDatum) => {
  const maand = []
  const eersteDagInMaand = Temporal.PlainDate.from({year:startDatum.year, month:startDatum.month, day:1})

  for(let dag = -(eersteDagInMaand.dayOfWeek - 1); dag <= (35-eersteDagInMaand.dayOfWeek); dag++) {
    maand.push(eersteDagInMaand.add({days: dag}))
  }

  return maand
}

const createTableDataCell = (date) => {
  const dataCell = document.createElement("td");
  if(date.month !== startDatum.month) {
    dataCell.classList.add("disabled")
  }
  const text = document.createTextNode(date.day)
  dataCell.appendChild(text)

  return dataCell
}

const creatWeekOfYearCell = (date) => {
  const dataCell = document.createElement("td");
  const text = document.createTextNode(date.weekOfYear)
  dataCell.appendChild(text)

  return dataCell
}

const displayCurrentDate = (startDatum) => {
  const month = document.querySelector(".calendar-header__month .month")
  const year = document.querySelector(".calendar-header__year .year")
  month.replaceChildren()
  year.replaceChildren()

  month.appendChild(document.createTextNode(startDatum.toLocaleString("en", {month: "long"})))
  year.appendChild(document.createTextNode(startDatum.year))
}

const displayMonthCalendar = (startDatum) => {
  const monthData = generateMonthlyCalendar(startDatum)
  const calendarBody = document.querySelector("#calendar-body")
  displayCurrentDate(startDatum)
  calendarBody.replaceChildren()
  let tableRow = document.createElement("tr")

  monthData.forEach((date,i) => {
    tableRow.appendChild(createTableDataCell(date))
    if((i+1) % 7 === 0) {
      tableRow.prepend(creatWeekOfYearCell(date))
      calendarBody.appendChild(tableRow)
      tableRow = document.createElement("tr")
    }
  })
}

document.addEventListener("DOMContentLoaded", () => {
  startDatum = Temporal.Now.plainDateISO()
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
