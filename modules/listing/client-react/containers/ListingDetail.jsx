import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'react-apollo';
import { compose } from '@gqlapp/core-common';

import { withCategories } from '@gqlapp/category-client-react/containers/CategoryOperations';

import {
  withListing,
  withCurrentUser,
  withToogleListingBookmark,
  withListingBookmarkStatus,
  updateListingState
} from './ListingOperations';

import ListingDetailView from '../components/ListingDetailView';
import { useListingWithSubscription } from './withSubscriptions';

const ListingDetail = props => {
  const { updateQuery, subscribeToMore, listing, history } = props;
  const listingsUpdated = useListingWithSubscription(subscribeToMore, listing && listing.id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (listingsUpdated) {
      updateListingState(listingsUpdated, updateQuery, history);
    }
  }, [history, listingsUpdated, props.location, updateQuery]);

  const bookmarkListing = async (id, userId) => {
    try {
      await props.addOrRemoveListingBookmark(id, userId);
    } catch (e) {
      throw Error(e);
    }
  };

  // console.log('props', props);
  return <ListingDetailView {...props} handleBookmark={bookmarkListing} />;
};

ListingDetail.propTypes = {
  loading: PropTypes.bool.isRequired,
  updateQuery: PropTypes.func,
  subscribeToMore: PropTypes.func,
  listing: PropTypes.object,
  history: PropTypes.object,
  navigation: PropTypes.object,
  location: PropTypes.object,
  addOrRemoveListingBookmark: PropTypes.func
};

export default compose(withCurrentUser, withListing, withToogleListingBookmark, withCategories)(ListingDetail);
