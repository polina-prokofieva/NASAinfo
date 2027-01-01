import React from 'react';
import withData from '../hoc-helpers/withData';
import classNames from 'classnames';
import withRenderAnimation from '../hoc-helpers/withRenderAnimation';
import styles from './PictureOfTheDay.module.scss';

const PictureOfTheDay = ({ data, rendered }) => {
  const {
    title, explanation, permalink, imageUrl, hdUrl, embedUrl, videoUrl
  } = data;

  const classes = classNames({
    [styles.PictureOfTheDay]: true,
    [styles.rendered]: rendered
  });

  const isVideo = Boolean(embedUrl || videoUrl);

  return (
    <section className={classes}>
      { (isVideo || imageUrl) && <figure className={classNames(styles.image, { [styles.video]: isVideo })}>
        { embedUrl && <iframe
          title={title}
          src={embedUrl}
          allow="encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        /> }
        { !embedUrl && videoUrl && <video src={videoUrl} controls /> }
        { imageUrl && <img alt={title} src={imageUrl} /> }
      </figure> }
      <div className={styles.description}>
        <article tabIndex="0" aria-label={title}>
          <h2>{title}</h2>
          <p>{explanation}</p>
        </article>
        <p className={styles.download}>
          { hdUrl ?
            <a href={hdUrl} target="_blank" rel="noopener noreferrer">Download HD</a> :
            <a href={permalink} target="_blank" rel="noopener noreferrer">Go to picture of the day</a>
          }
        </p>
      </div>
    </section>
  );
};

export default withData(withRenderAnimation(PictureOfTheDay));
