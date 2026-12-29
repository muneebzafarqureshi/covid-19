import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import App from './App';
import { fetchCountries, fetchDailyData, fetchData } from './api';

// jsdom has no canvas, so show the chart data as text instead.
vi.mock('react-chartjs-2', () => ({
  Line: ({ data }) => <div data-testid="line">{data.labels.length}</div>,
  Bar: ({ data, options }) => (
    <div data-testid="bar">
      {options.plugins.title.text}: {JSON.stringify(data.datasets[0].data)}
    </div>
  ),
}));

const card = (title) => within(screen.getByText(title).parentElement);

test('the saved data has the final Johns Hopkins totals', async () => {
  expect(await fetchData()).toEqual({
    confirmed: 676570149,
    deaths: 6881802,
    recovered: { value: 130899061, date: '2021-08-04' },
    lastUpdate: '2023-03-09',
  });
  expect(await fetchDailyData()).toHaveLength(1143);
  expect(await fetchCountries()).toHaveLength(201);
});

test('shows the global totals and the daily chart', async () => {
  render(<App />);
  await screen.findByText('Infected');
  expect(await card('Infected').findByText('676,570,149', {}, { timeout: 4000 })).toBeVisible();
  expect(card('Infected').getByText('As of 9 Mar 2023')).toBeVisible();
  expect(card('Recovered').getByText('As of 4 Aug 2021')).toBeVisible();
  expect(screen.getByTestId('line')).toHaveTextContent('1143');
});

test('switches to a country and back', async () => {
  const user = userEvent.setup();
  render(<App />);
  const picker = await screen.findByLabelText('Country');
  await screen.findByRole('option', { name: 'Korea, South' });

  await user.selectOptions(picker, 'Spain');
  const spain = await fetchData('Spain');
  expect(await screen.findByTestId('bar')).toHaveTextContent(
    `Totals in Spain: ${JSON.stringify([spain.confirmed, spain.recovered.value, spain.deaths])}`,
  );

  expect(await card('Infected').findByText('13,770,429', {}, { timeout: 4000 })).toBeVisible();
  expect(await card('Deaths').findByText('119,479', {}, { timeout: 4000 })).toBeVisible();

  await user.selectOptions(picker, '');
  expect(await screen.findByTestId('line')).toBeVisible();
});

test('says when recoveries were never reported', async () => {
  const user = userEvent.setup();
  render(<App />);
  await screen.findByRole('option', { name: 'Sweden' });
  await user.selectOptions(screen.getByLabelText('Country'), 'Sweden');
  expect(await card('Recovered').findByText('Not reported')).toBeVisible();
});
