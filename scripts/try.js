import { addDays, isSaturday, formatDate } from "../src/utils/dates.js"

console.log(addDays("2026-12-31", 1))    // attendu : 2027-01-01
console.log(addDays("2026-12-05", -1))   // attendu : 2026-12-04
console.log(addDays("2027-03-27", 1))    // attendu : 2027-03-28
console.log(isSaturday("2026-12-05"))    // attendu : true
console.log(isSaturday("2026-12-04"))    // attendu : false
console.log(formatDate("2026-12-05"))    // attendu : samedi 5 décembre