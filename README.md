# COVID-19 Tracker

A React dashboard of COVID-19 cases, recoveries and deaths, worldwide and by country, from January 2020 to March 2023.

**[Open the live app](https://muneebzafarqureshi.github.io/covid-19/)**

![COVID-19 Tracker showing global totals and a chart of cases and deaths over time](docs/screenshot.png)

## Features

- Global totals for confirmed cases, recoveries and deaths
- A chart of worldwide cases and deaths over time
- Totals and a bar chart for each country or region

## Data

The app first used the live API at `covid19.mathdro.id`, which is now offline. It now uses a saved copy of the data that API was built on, so it needs no server:

> COVID-19 Data Repository by the Center for Systems Science and Engineering (CSSE) at Johns Hopkins University, https://github.com/CSSEGISandData/COVID-19, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Provinces are added together to give country totals.

Things to know about the figures:

- They are historical. The source stopped collecting data on 10 March 2023.
- Recoveries stopped being reported earlier, by 4 August 2021 at the latest, so each figure shows its own date. The global recovery total leaves out countries that had already stopped, including the US.
- A few entries are not countries, such as cruise ships and the Olympic Games. They are kept as they appear in the source.

`npm run build:data` rebuilds `src/data/covid19.json` from the source.

## Built with

- [React 19](https://react.dev/) and [Vite](https://vite.dev/)
- [Material UI](https://mui.com/) for the interface
- [Chart.js](https://www.chartjs.org/) with [react-chartjs-2](https://react-chartjs-2.js.org/) for charts
- [Vitest](https://vitest.dev/), [Testing Library](https://testing-library.com/) and [ESLint](https://eslint.org/) for checks

## Getting started

You need [Node.js](https://nodejs.org/) 24.15 or later (22.22.2 or later on the 22.x line also works).

```bash
git clone https://github.com/muneebzafarqureshi/covid-19.git
cd covid-19
npm install
npm run dev
```

Then open the address that Vite prints, usually http://localhost:5173.

## Scripts

| Command              | What it does                             |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Starts the development server            |
| `npm run build`      | Builds the app for production in `dist/` |
| `npm run preview`    | Serves the production build locally      |
| `npm test`           | Runs the tests                           |
| `npm run lint`       | Checks the code with ESLint              |
| `npm run build:data` | Rebuilds the saved dataset               |

## Deployment

GitHub Actions audits, lints, tests and builds every pull request. Pushes to `master` are also deployed to GitHub Pages. For that, set **Settings → Pages → Source** to **GitHub Actions** once.

## Author

[Muneeb Zafar Qureshi](https://github.com/muneebzafarqureshi)
