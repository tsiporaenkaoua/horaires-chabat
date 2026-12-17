const BASE_URL = "https://www.hebcal.com/hebcal"


export class HebcalError extends Error {
  constructor(type, message, status = null) {
    super(message)
    this.name = "HebcalError"
    this.type = type
    this.status = status
  }
}


export function buildUrl({ geonameid, israel, start, end, candleMinutes, havdalah }) {
  const params = new URLSearchParams({
    v: "1",
    cfg: "json",              // le format de réponse
    c: "on",                // les bougies
    s: "on",                // la paracha
    leyning: "off",
    geo: "geoname",
    geonameid: String(geonameid),   // la ville
    start: start,               // début de période
    end: end,                 // fin de période
  })

  // 1) Calendrier d'Israël : seulement si israel est vrai
  if (israel) {
    params.set("i", "on")
  }

  // 2) Minutes avant le coucher du soleil : seulement si l'utilisateur a choisi
  if (candleMinutes!==null && candleMinutes!==undefined) {
    params.set("b", String(candleMinutes))
  }

  // 3) Havdalah : une seule méthode à la fois
  if (havdalah.mode === "fixed") {
    params.set("m", String(havdalah.minutes))
  } else {
    params.set("M", "on")
  }

  return `${BASE_URL}?${params}`
}

export async function fetchCalendar(options) {
  const url = buildUrl(options)

  // 1) Envoi de la requête : échec possible si le réseau est coupé
  let response
  try {
    response = await fetch(url)
  } catch {
    throw new HebcalError("network", "Impossible de joindre Hebcal. Vérifie ta connexion.")
  }

  // 2) Le serveur a répondu, mais est-ce un succès ?
  if (!response.ok) {
    throw new HebcalError("http", `Hebcal a répondu avec le statut ${response.status}.`, response.status)
  }

  // 3) Lecture du JSON : échec possible si le contenu n'est pas du JSON
  let data
  try {
    data = await response.json()
  } catch {
    throw new HebcalError("invalid", "La réponse de Hebcal n'est pas du JSON valide.")
  }

  // 4) Le JSON est-il bien ce qu'on attend ? Il doit avoir un tableau "items"
  if (!data || !Array.isArray(data.items)) {
    throw new HebcalError("invalid", "La réponse de Hebcal ne contient pas de liste d'événements.")
  }

  return data
}