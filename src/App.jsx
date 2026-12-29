import { Component } from 'react';

import { Cards, Chart, CountryPicker } from './components';
import styles from './App.module.css';
import { fetchData } from './api';
import coronaImg from './images/image.png';

class App extends Component {
  state = {
    data: {},
    country: '',
  };

  async componentDidMount() {
    this.setState({ data: await fetchData() });
  }

  handleCountryChange = async (country) => {
    this.setState({ data: await fetchData(country), country });
  };

  render() {
    const { data, country } = this.state;
    return (
      <div className={styles.container}>
        <img className={styles.image} src={coronaImg} alt="COVID-19" />
        <Cards data={data} />
        <CountryPicker handleCountryChange={this.handleCountryChange} />
        <Chart data={data} country={country} />
        <p className={styles.source}>
          Historical data up to 9 March 2023, when collection ended. Source:{' '}
          <a href="https://github.com/CSSEGISandData/COVID-19">JHU CSSE COVID-19 Data</a> (
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), summarised by
          country.
        </p>
      </div>
    );
  }
}

export default App;
