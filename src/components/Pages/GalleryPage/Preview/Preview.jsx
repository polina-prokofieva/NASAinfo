import React, { useState } from 'react';
import classNames from 'classnames';
import { convertDateToString } from '../../../../utils/dateUtils';
import styles from "./Preview.module.scss";

// The same as $size in Preview.module.scss
const previewHeight = 270;

const Preview = ({
  url, srcSet, ratio, location, center, description, title, date_created
}) => {
  const [loaded, setLoaded] = useState(false);

  const content = {
    location, center, title,
    date: convertDateToString(new Date(date_created))
  };

  return (
    <li
      className={classNames(styles.Preview, { [styles.loaded]: loaded })}
      style={{ '--ratio': ratio }}
    >
      <img
        alt={title}
        loading="lazy"
        sizes={`auto, ${Math.round(previewHeight * ratio)}px`}
        srcSet={srcSet}
        src={url}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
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
