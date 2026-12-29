// Turns the Johns Hopkins time series into the small file the app loads,
// src/data/covid19.json. The source stopped updating on 10 March 2023.
import { writeFile } from 'node:fs/promises';

const SOURCE =
  'https://raw.githubusercontent.com/CSSEGISandData/COVID-19/master/csse_covid_19_data/csse_covid_19_time_series';

// Some place names are quoted because they contain a comma, e.g. "Korea, South".
const parseLine = (line) =>
  [...`,${line}`.matchAll(/,(?:"([^"]*)"|([^,]*))/g)].map((m) => m[1] ?? m[2]);

// '3/9/23' -> '2023-03-09'
const toIsoDate = (date) => {
  const [month, day, year] = date.split('/');
  return `20${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

const sumRows = (a, b) => a.map((value, i) => value + b[i]);

const load = async (name) => {
  const response = await fetch(`${SOURCE}/time_series_covid19_${name}_global.csv`);
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  const [header, ...rows] = (await response.text()).trim().split(/\r?\n/).map(parseLine);

  // Some countries are split into provinces, so add their rows together.
  const byCountry = {};
  for (const [, country, , , ...counts] of rows) {
    const values = counts.map(Number);
    if (values.length !== header.length - 4 || values.some(Number.isNaN)) {
      throw new Error(`${name}: unexpected data for ${country}`);
    }
    byCountry[country] = byCountry[country] ? sumRows(byCountry[country], values) : values;
  }
  return {
    dates: header.slice(4).map(toIsoDate),
    byCountry,
    global: Object.values(byCountry).reduce(sumRows),
  };
};

const [confirmed, deaths, recovered] = await Promise.all(
  ['confirmed', 'deaths', 'recovered'].map(load),
);

// Recoveries stopped being reported before the rest, and are 0 from then on.
// Use the last real figure and its date, or null where there never was one.
const lastRecovered = (series) => {
  const i = series.findLastIndex((value) => value > 0);
  return i === -1 ? null : { value: series[i], date: recovered.dates[i] };
};

const summary = (pick) => ({
  confirmed: pick(confirmed).at(-1),
  deaths: pick(deaths).at(-1),
  recovered: lastRecovered(pick(recovered)),
});

const dataset = {
  lastUpdate: confirmed.dates.at(-1),
  global: summary((series) => series.global),
  countries: Object.fromEntries(
    Object.keys(confirmed.byCountry)
      .sort()
      .map((name) => [name, summary((series) => series.byCountry[name])]),
  ),
  daily: confirmed.dates.map((date, i) => [date, confirmed.global[i], deaths.global[i]]),
};

await writeFile(new URL('../src/data/covid19.json', import.meta.url), `${JSON.stringify(dataset)}\n`);
console.log(`Saved ${Object.keys(dataset.countries).length} countries, ${dataset.daily.length} days`);
