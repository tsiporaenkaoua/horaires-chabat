// Fabrique un objet Date en UTC à partir de "AAAA-MM-JJ"
function toUtcDate(ymd) {
  const [year, month, day] = ymd.split("-").map(Number)
  return new Date(Date.UTC(year, month-1, day))
}

// Ajoute (ou retire, si négatif) des jours à une date "AAAA-MM-JJ"
export function addDays(ymd, days) {
  const date = toUtcDate(ymd)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

// Vrai si la date est un samedi
export function isSaturday(ymd) {
  return toUtcDate(ymd).getUTCDay() === 6
}

// Affiche "samedi 5 décembre"
export function formatDate(ymd, locale = "fr-FR") {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(toUtcDate(ymd))
}