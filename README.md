# Durban Bus Schedules

A web app for Durban Transport (municipal) buses. Riders see the next bus at their stop, which buses are near them, and every stop a bus passes, in both directions.

It's still in progress. Bus routes are being added area by area from the official timetables.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The whole app: layout, styles and code in one file. Plain HTML, CSS and JavaScript, with no framework and no build step. |
| `routes.json` | All the routes: stops, times between stops, map points and timetables. The app loads it when it opens. |
| `sw.js` | Service worker: saves the app, the timetables and the map squares you've viewed on the phone, so it works with no data. |
| `manifest.json` + icons | Lets people install the app on their home screen. |

## How a route is stored (`routes.json`)

Each route looks like this (shortened):

```json
{
  "id": "kwak734",
  "area": "KwaMashu",
  "code": "734",
  "name": "KwaMashu K – Market – Pine Street Rank",
  "stops": ["KwaMashu K (Mpangele Rd)", "…", "Pine Street Rank"],
  "offsets": [0, 1, 1, 2, "…", 81],
  "shape": [[-29.742, 30.982, 0], "…"],
  "departures": {
    "out": {"weekday": ["06:30", "08:00"], "saturday": [], "sunday": []},
    "in":  {"weekday": ["08:20", "09:20"], "saturday": [], "sunday": []}
  },
  "note": "Street-by-street route description…"
}
```

- `stops`: every stop in order, from the start of the route to the end.
- `offsets`: minutes from the first stop to each stop. These are estimates; only the departure times come from the timetable.
- `shape`: `[latitude, longitude, minutes]` points used for the map and to find the nearest stop. Positions are approximate and are being checked on foot.
- `departures.out`: times the bus leaves the **first** stop. `departures.in`: times it leaves the **last** stop, going back.

## Features

- **My location**: finds the nearest stop with the phone's GPS (needs https).
- **Buses near you**: shows the buses at the stops around you, split into "to town" and "other ways".
- **Where am I going?**: lists every stop in both directions. Picking one sets the direction automatically.
- **Time sign**: shows the next scheduled bus at your stop and how long until it comes. Tap it for every time that day or any other day, with a "Leaving at" time picker.
- **Direction and destination**: lists every place you can reach from your stop on every bus that stops there, grouped by which way it heads.
- **Map**: real street map (OpenStreetMap, detailed or simple style). Shows every route and area; hover or tap an area to light up the buses through it. Buses move along the route, estimated from the timetable. Your live location moves with a direction arrow, the map can follow you, and it counts the stops left. You can also choose your location by tapping the map. If the map library can't load, a simple drawn map is shown instead.
- **Works with no data**: after the first visit, the app, timetables and map squares already viewed are saved on the phone. GPS works without data.
- **Installable**: "Add to Home screen" puts it on the phone like a normal app.
- **Areas**: every bus is listed under every area it passes through, not only where it starts.
- **Languages**: English, isiZulu, isiXhosa, Afrikaans, Sepedi, Sesotho, Setswana, Xitsonga and more.

## Still to do

- Live bus reports shared between riders (planned with Firebase). Right now reports stay on the phone that made them.
- More areas and route descriptions.
- Checking stop positions on the ground.

## Running it locally

The app loads `routes.json`, so open it through a small web server, not by double-clicking the file:

```
python3 -m http.server
```

Then go to http://localhost:8000.
