import React from 'react';
import Preview from './Preview/Preview';
import ErrorBoundry from '../../ErrorBoundry/ErrorBoundry';
import withData from '../../hoc-helpers/withData';
import { normalizeImage } from '../../../utils/galleryUtils';
import styles from './GalleryPage.module.scss';

const GalleryPage = ({ data }) => {
  const { collection } = data;
  const { items } = collection;

  const images = items
    .filter(({ links }) => links?.length)
    .map(normalizeImage);

  return (
    <ErrorBoundry>
      <main className={styles.GalleryPage}>
        <ul className={styles.content}>
          { images.map((image) => <Preview
            key={image.nasa_id}
            { ...image }
          />) }
        </ul>
      </main>
    </ErrorBoundry>
  );
};

export default withData(GalleryPage);
