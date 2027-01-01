import React, { useEffect, useState } from 'react';

const withRenderAnimation = (View) => {
  return ({
    delay = 200,
    ...otherProps
  }) => {
    const [rendered, setRendered] = useState(false);

    useEffect(() => {
      const timer = setTimeout(
        () => setRendered(true),
        delay
      );

      return () => clearTimeout(timer);
    }, [delay]);

    const viewProps = {
      ...otherProps,
      rendered
    };

    return <View { ...viewProps } />
  };
}
 
export default withRenderAnimation;
