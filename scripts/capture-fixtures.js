import { mkdir, writeFile } from "node:fs/promises"
import { fetchCalendar } from "../src/services/hebcalAPI.js"
import { getCityById } from "../src/config/cities.js"

const OUT_DIR = new URL("../src/__tests__/fixtures/", import.meta.url)

const CASES = [
  { file: "paris-winter.json", cityId: "paris", start: "2026-12-03", end: "2027-02-15" },
  { file: "paris-dst.json", cityId: "paris", start: "2027-03-10", end: "2027-04-05"},
  { file: "newyork-dst.json", cityId: "new-york", start: "2027-03-10", end: "2027-04-05"},
  { file: "paris-pessah.json", cityId: "paris", start: "2027-04-15", end: "2027-04-30"},
  { file: "jerusalem-winter.json", cityId: "jerusalem", start: "2026-12-03", end: "2027-01-15"},
]

await mkdir(OUT_DIR, { recursive: true })

for (const c of CASES) {
  const city = getCityById(c.cityId)

  const request = {
    geonameid: city.geonameid,
    israel: city.israel,
    start: c.start,
    end: c.end,
    candleMinutes: null,
    havdalah: { mode: "nightfall", minutes: 50 },
  }

  const response = await fetchCalendar(request)

  await writeFile(new URL(c.file, OUT_DIR), JSON.stringify({ request, response }, null, 2))
  console.log("OK", c.file, "-", response.location.title, "-", response.items.length, "événements")
}