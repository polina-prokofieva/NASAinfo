import React, { useState, useCallback } from 'react';
import PictureOfTheDay from '../../PictureOfTheDay/PictureOfTheDay';
import withData from '../../hoc-helpers/withData';
import DateSwitcher from './DateSwitcher/DateSwitcher';
import { getNextDay, getPrevDay, formatDate, parseDate } from '../../../utils/dateUtils';
import styles from './HomePage.module.scss';

const firstDate = parseDate('1995-06-16');

// `data` is the latest picture: today's one may be not published yet
const HomePage = ({ data: latest, getData }) => {
  const latestDate = parseDate(latest.date);
  const [date, setDate] = useState(latestDate);

  const day = formatDate(date);
  const isLatest = day === formatDate(latestDate);

  const memoizedGetData = useCallback(
    () => isLatest ? Promise.resolve(latest) : getData(day),
    [day, isLatest, latest, getData]
  );

  return (
    <main className={styles.HomePage} id="homePage">
      <DateSwitcher
        date={date}
        hasPrev={date > firstDate}
        hasNext={!isLatest}
        toPrevDay={() => setDate(getPrevDay)}
        toNextDay={() => setDate(getNextDay)}
      />
      <PictureOfTheDay getData={memoizedGetData} />
    </main>
  );
};

export default withData(HomePage);
