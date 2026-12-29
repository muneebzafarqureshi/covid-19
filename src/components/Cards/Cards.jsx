import { useRef } from 'react';
import { Card, CardContent, Typography, Grid } from '@mui/material';
import { useCountUp } from 'react-countup';
import cx from 'classnames';
import styles from './Cards.module.css';

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

// Uses the hook because the package's default export breaks in Vite's production build.
// Give it a key, since the hook does not pick up a new value by itself.
const AnimatedNumber = ({ value }) => {
  const ref = useRef(null);
  useCountUp({ ref, start: 0, end: value, duration: 2.5, separator: ',' });
  return <span ref={ref} />;
};

const StatCard = ({ title, value, date, description, className }) => (
  <Grid component={Card} size={{ xs: 12, md: 3 }} className={cx(styles.card, className)}>
    <CardContent>
      <Typography color="textSecondary" gutterBottom>
        {title}
      </Typography>
      <Typography variant="h5" component="p">
        {value === undefined ? 'Not reported' : <AnimatedNumber key={value} value={value} />}
      </Typography>
      {date && <Typography color="textSecondary">As of {formatDate(date)}</Typography>}
      <Typography variant="body2">{description}</Typography>
    </CardContent>
  </Grid>
);

const Cards = ({ data: { confirmed, recovered, deaths, lastUpdate } }) => {
  if (confirmed === undefined) {
    return 'Loading...';
  }
  return (
    <div className={styles.container}>
      <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
        <StatCard
          title="Infected"
          value={confirmed}
          date={lastUpdate}
          description="Total confirmed cases of COVID-19"
          className={styles.infected}
        />
        <StatCard
          title="Recovered"
          value={recovered?.value}
          date={recovered?.date}
          description="Last reported recoveries from COVID-19"
          className={styles.recovered}
        />
        <StatCard
          title="Deaths"
          value={deaths}
          date={lastUpdate}
          description="Total deaths caused by COVID-19"
          className={styles.deaths}
        />
      </Grid>
    </div>
  );
};

export default Cards;
