import React, { useEffect } from 'react';
import { PropTypes } from 'prop-types';
import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { withCategories } from '@gqlapp/category-client-react/containers/CategoryOperations';
import CategoryPageListingsComponent from '../components/CategoryPageListingsComponent';
import { useListingsWithSubscription } from './withSubscriptions';
import {
  withListings,
  updateListingsState,
  withCurrentUser,
  withFilterUpdating,
  withOrderByUpdating,
  withListingsState
} from './ListingOperations';

const CategoryPageListings = props => {
  const { updateQuery, subscribeToMore, categoryTitle, filter, onFiltersRemove, loading, loadingState } = props;
  const listingsUpdated = useListingsWithSubscription(subscribeToMore, filter);
  useEffect(() => {
    if (listingsUpdated) {
      updateListingsState(listingsUpdated, updateQuery);
    }
  });

  // Entering a category clears the filters left by other pages, once. Doing
  // this on every render would also clear the price the shopper picks here.
  useEffect(() => {
    onFiltersRemove({
      searchText: '',
      category: categoryTitle,
      lowerCost: 0,
      upperCost: 0,
      isActive: false,
      weightCategory: '',
      lowerWeight: 0,
      upperWeight: 0
    });
  }, [categoryTitle, onFiltersRemove]);

  // Wait until the filter is on this category, so other listings never flash.
  const ready = !loading && !loadingState && filter && filter.category === categoryTitle;

  return <>{ready && <CategoryPageListingsComponent {...props} />}</>;
};

CategoryPageListings.propTypes = {
  subscribeToMore: PropTypes.func,
  filter: PropTypes.object,
  updateQuery: PropTypes.func
};

export default compose(
  withListingsState,
  withCurrentUser,
  withListings,
  withFilterUpdating,
  withOrderByUpdating,
  withCategories,
  translate('listing')
)(CategoryPageListings);
