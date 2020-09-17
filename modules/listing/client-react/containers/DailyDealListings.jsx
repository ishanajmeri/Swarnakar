import React, { useEffect } from 'react';
import { PropTypes } from 'prop-types';

import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';

import ListingCatalogueView from '../components/ListingCatalogueView.web';
import { useListingsWithSubscription } from './withSubscriptions';
import {
  withListings,
  withListingsState,
  updateListingsState,
  withCurrentUser,
  withFilterUpdating,
  withDailyDealListings
} from './ListingOperations';

const ListingsCatalogue = props => {
  // console.log('props', props);
  const pageTitle = `Month's Gemstone`;
  return <ListingCatalogueView Nofilters={true} pageTitle={pageTitle} {...props} />;
};

ListingsCatalogue.propTypes = {
  subscribeToMore: PropTypes.func,
  filter: PropTypes.object,
  updateQueryListings: PropTypes.func
};

export default compose(
  withCurrentUser,

  withDailyDealListings,
  translate('listing')
)(ListingsCatalogue);
