import React from 'react';
import { convertDateToString } from '../../../../utils/dateUtils';
import styles from './DateSwitcher.module.scss';

const DateSwitcher = ({ date, hasPrev, hasNext, toPrevDay, toNextDay }) => {
  return (
    <div className={styles.DateSwitcher}>
      <button
        type="button"
        aria-label="Previous day"
        disabled={!hasPrev}
        onClick={toPrevDay}
      >◀</button>
      <span className={styles.date}>{ convertDateToString(date) }</span>
      <button
        type="button"
        aria-label="Next day"
        disabled={!hasNext}
        onClick={toNextDay}
      >▶</button>
    </div>
  );
};

export default DateSwitcher;
