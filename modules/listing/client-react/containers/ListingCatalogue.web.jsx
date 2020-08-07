import React, { useEffect } from 'react';
import { message } from 'antd';
import { graphql } from 'react-apollo';
import { PropTypes } from 'prop-types';

import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { FormError } from '@gqlapp/forms-client-react';

import { withCategories } from '@gqlapp/category-client-react/containers/CategoryOperations';
import ADD_TO_CART from '@gqlapp/order-client-react/graphql/AddToCart.graphql';
import ListingCatalogueView from '../components/ListingCatalogueView.web';
import { useListingsWithSubscription } from './withSubscriptions';
import {
  withListings,
  updateListingsState,
  withFilterUpdating,
  withOrderByUpdating,
  withListingsState,
  withCurrentUser,
} from './ListingOperations';

const ListingsCatalogue = props => {
  const { updateQuery, subscribeToMore, filter, onSearchTextChange, location, history, currentUser } = props;
  const listingsUpdated = useListingsWithSubscription(subscribeToMore, filter);

  useEffect(() => {
    if (listingsUpdated) {
      updateListingsState(listingsUpdated, updateQuery);
    }
  });

  const filterss = {
    searchText: '',
    category: '',
    lowerCost: 0,
    upperCost: 0,
    isActive: false,
    weightCategory: '',
    lowerWeight: 0,
    upperWeight: 0,
  };
  props.onFiltersRemove(filterss);
  if (location && location.search && location.search !== '') {
    const searchT = location.search.substring(1);
    onSearchTextChange(searchT);
  }

  const onFiltersRemove = filtersss => {
    console.log('onFilters remove');
    props.onFiltersRemove(filtersss);

    history &&
      history.replace('/listing_catalogue', {
        search: '',
      });
  };
  const handleSubmit = async listing => {
    // Call Mutation
    const obj = {
      consumerId: currentUser.id,
      orderDetail: {
        cost: parseInt(listing.listingCost.cost),
        title: listing.title,
        quantity: 1,
        // date:values.date,
        thumbnail:
          'https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcQXZ8SesX28HePAR71L995TcEpkx91g6SudGMG9FSC97oCkKkSI&usqp=CAU',
      },
    };

    try {
      await props.addToCart(obj);
    } catch (e) {
      message.error('Failed!');
      console.log(e);
      throw new FormError('Failed!', e);
    }

    // Add Message
    message.success('Success! Complete your Order.');
  };

  console.log('props', props);
  const pageTitle = 'All Listings';
  return <ListingCatalogueView pageTitle={pageTitle} onSubmit={handleSubmit} {...props} onFiltersRemove={onFiltersRemove} />;
};

ListingsCatalogue.propTypes = {
  subscribeToMore: PropTypes.func,
  filter: PropTypes.object,
  updateQuery: PropTypes.func,
};

export default compose(
  withCurrentUser,
  withListingsState,
  withListings,
  withFilterUpdating,
  withOrderByUpdating,
  withCategories,
  graphql(ADD_TO_CART, {
    props: ({ mutate }) => ({
      addToCart: async values => {
        console.log('mutation start', values);
        await mutate({
          variables: {
            input: values,
          },
        });
        console.log(values, 'mutation called');
      },
    }),
  }),
  translate('listing')
)(ListingsCatalogue);
