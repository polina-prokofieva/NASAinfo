import React, { useState, useEffect } from 'react';
import Spinner from '../Spinner/Spinner';
import Error from '../Error/Error';

const withData = (View) => {
  return ({ getData }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
      // Answers to outdated requests are ignored
      let isActual = true;

      setLoading(true);
      setError(false);

      getData()
        .then(data => {
          if (isActual) {
            setData(data);
            setLoading(false);
          }
        })
        .catch(() => {
          if (isActual) {
            setError(true);
            setLoading(false);
          }
        });

      return () => {
        isActual = false;
      };
    }, [getData]);

    if (loading) {
      return <Spinner />;
    }

    if (error) {
      return <Error />;
    }

    return <View data={data} getData={getData} />;
  }
};

export default withData;
