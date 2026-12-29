// The live API this app used (covid19.mathdro.id) is offline, so the figures
// come from a saved copy of the dataset it was built on. See the README.
import dataset from '../data/covid19.json';

export const fetchData = async (country) => {
  const { confirmed, recovered, deaths } = country ? dataset.countries[country] : dataset.global;
  return { confirmed, recovered, deaths, lastUpdate: dataset.lastUpdate };
};

export const fetchDailyData = async () =>
  dataset.daily.map(([date, confirmed, deaths]) => ({ date, confirmed, deaths }));

export const fetchCountries = async () => Object.keys(dataset.countries);
