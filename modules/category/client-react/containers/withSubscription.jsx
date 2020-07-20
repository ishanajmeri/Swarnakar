import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Subscription } from 'react-apollo';

import CATEGORY_SUBSCRIPTION from '../graphql/CategoriesSubscription.graphql';

export const useCategoriesWithSubscription = (subscribeToMore, filter) => {
  const [categoriesUpdated, setCategoriesUpdated] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToCategories();
    return () => unsubscribe();
  });

  const subscribeToCategories = () => {
    return subscribeToMore({
      document: CATEGORY_SUBSCRIPTION,
      variables: { filter },
      updateQuery: (
        prev,
        {
          subscriptionData: {
            data: { categoriesUpdated: newData }
          }
        }
      ) => {
        setCategoriesUpdated(newData);
      }
    });
  };

  return categoriesUpdated;
};

export default Component => {
  const CategoriesWithSubscription = props => {
    const { filter } = props;
    return (
      <Subscription subscription={CATEGORY_SUBSCRIPTION} variables={{ filter }}>
        {({ data, loading }) => {
          if (!loading && data.categoriesUpdated) {
            return <Component {...props} categoriesUpdated={data.categoriesUpdated} />;
          }

          return <Component {...props} />;
        }}
      </Subscription>
    );
  };

  CategoriesWithSubscription.propTypes = {
    filter: PropTypes.object
  };

  return CategoriesWithSubscription;
};
