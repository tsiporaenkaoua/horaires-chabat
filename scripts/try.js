import { getLocalDate, formatTime, todayYmd } from "../src/utils/dates.js"

console.log(1, getLocalDate("2027-03-26T23:50:00-05:00"))                       // 2027-03-26
console.log(2, formatTime("2027-03-26T18:10:00+01:00", "Europe/Paris"))         // 18:10
console.log(3, formatTime("2027-04-02T20:05:00+02:00", "Europe/Paris"))         // 20:05
console.log(4, formatTime("2027-03-26T18:10:00-04:00", "America/New_York"))     // 18:10
console.log(5, formatTime("2027-04-16T20:25:00+02:00", "America/New_York"))     // ?
console.log(6, todayYmd(new Date(2026, 11, 3, 23, 30)))                         // 2026-12-03

const iso = "2027-03-26T18:10:00-04:00"

const sansFuseau = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
}).format(new Date(iso))

console.log("sans fuseau :", sansFuseau)    
console.log("avec fuseau :", formatTime(iso, "America/New_York"))