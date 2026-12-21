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

// Affiche  le forlat "samedi 5 décembre"
export function formatDate(ymd, locale = "fr-FR") {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(toUtcDate(ymd))
}

// Date locale de la ville, lue directement dans la chaîne 
export function getLocalDate(iso) {
  return iso.slice(0, 10)
}

// Heure affichée dans le fuseau de la VILLE, pas celui de l'ordinateur
export function formatTime(iso, tzid, locale = "fr-FR") {
  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: tzid,
  }).format(new Date(iso))
}

// "Aujourd'hui" chez l'utilisateur, au format "AAAA-MM-JJ"
export function todayYmd(now = new Date()) {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}