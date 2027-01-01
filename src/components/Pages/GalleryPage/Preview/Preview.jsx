import React from 'react';
import { convertDateToString } from '../../../../utils/dateUtils';
import styles from "./Preview.module.scss";

const Preview = ({
  url, location, center, description, title, date_created
}) => {
  const content = {
    location, center, title,
    date: convertDateToString(new Date(date_created))
  };

  return (
    <li className={styles.Preview}>
      <img alt={title} src={url} />
      <div className={styles.description}>
        <ul className={styles.list}>
          { Object.keys(content).filter(key => content[key]).map(key => (
            <li key={key} className={styles.listItem}>
              <span className={styles.key}>{key}: </span>
              <span className={styles.value}>{content[key]}</span>
            </li>
          )) }
        </ul>
        <p className={styles.text}>{description}</p>
      </div>
    </li>
  );
};

export default Preview;
