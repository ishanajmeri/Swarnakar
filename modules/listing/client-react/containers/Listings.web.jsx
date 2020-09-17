import React, { useEffect } from 'react';
import { PropTypes } from 'prop-types';
import { compose } from '@gqlapp/core-common';

import { translate } from '@gqlapp/i18n-client-react';
import { withCategories } from '@gqlapp/category-client-react/containers/CategoryOperations';
import ListingsView from '../components/ListingsView';

import { useListingsWithSubscription } from './withSubscriptions';
import {
  withListings,
  withListingsDeleting,
  updateListingsState,
  withToogleListingActive,
  withFilterUpdating,
  withOrderByUpdating,
  withListingsState
} from './ListingOperations';

const Listings = props => {
  // console.log("listings admin", props);
  const { updateQueryListings, subscribeToMore } = props;
  const filter = {};
  const listingsUpdated = useListingsWithSubscription(subscribeToMore, filter);

  useEffect(() => {
    if (listingsUpdated) {
      updateListingsState(listingsUpdated, updateQueryListings);
    }
  });
  const title = 'All Listings';
  return <ListingsView pageTitle={title} {...props} />;
};

Listings.propTypes = {
  subscribeToMore: PropTypes.func,
  filter: PropTypes.object,
  updateQuery: PropTypes.func
};

export default compose(
  withListingsState,
  withListings,
  withListingsDeleting,
  withToogleListingActive,
  withFilterUpdating,
  withOrderByUpdating,
  withCategories
)(translate('listing')(Listings));
