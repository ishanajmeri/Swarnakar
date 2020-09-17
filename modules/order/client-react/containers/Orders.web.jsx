import React, { useEffect } from 'react';
import { message } from 'antd';
import PropTypes from 'prop-types';
import Helmet from 'react-helmet';
import update from 'immutability-helper';
import { Link } from 'react-router-dom';
import { graphql } from 'react-apollo';

import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { Button, PageLayout } from '@gqlapp/look-client-react';
import settings from '@gqlapp/config';
import {
  withOrdersOrderByUpdating,
  withOrdersStateQuery,
  withUpdateOrdersFilter,
  withOrders
} from './OrdersOperations';
import PATCH_ORDER from '../graphql/PatchOrder.graphql';
import ORDERS_SUBSCRIPTION from '../graphql/OrdersSubscription.graphql';

import OrdersListView from '../components/OrdersListView';
import OrdersFilterView from '../components/OrdersFilterView';

const Orders = props => {
  const filter = {};
  useEffect(() => {
    // console.log('use effect', props.subscribeToMore);
    const subscribe = subscribeToOrders(props.subscribeToMore);
    props.refetch();
    return () => subscribe();
  });

  const renderMetaData = () => (
    <Helmet
      title={`${settings.app.name} - ${'Orders-Admin'}`}
      meta={[
        {
          name: 'description',
          content: `${settings.app.name} - ${'View and edit Orders'}`
        }
      ]}
    />
  );
  const handleState = async (id, state) => {
    try {
      await props.patchOrder({ id, state: state.toUpperCase() });
    } catch (e) {
      message.error('Failed!');
      console.log(e);
    }
  };

  // console.log('props', props);
  return (
    <PageLayout>
      {renderMetaData()}
      <h2>Orders</h2>
      {/* <Link to="/users/new">
        <Button color="primary">{t('users.btn.add')}</Button>
      </Link> */}
      <hr />
      <OrdersFilterView {...props} filter={filter} />
      <hr />
      <OrdersListView {...props} onState={handleState} />
    </PageLayout>
  );
};

// Orders.propTypes = {
//   usersUpdated: PropTypes.object,
//   updateQuery: PropTypes.func,
//   t: PropTypes.func,
//   subscribeToMore: PropTypes.func,
//   filter: PropTypes.object
// };

const onAddOrder = (prev, node) => {
  // console.log('subscription add', prev, node);
  // ignore if duplicate
  // if (prev.blogs.some(item => node.id === item.id)) {
  //   return prev;
  // }
  return update(prev, {
    orders: {
      $set: node
    }
  });
};

const onDeleteOrder = (prev, node) => {
  // console.log('subscription deleted');

  // ignore if not found
  if (prev.id !== node.id) {
    return prev;
  }

  return update(prev, {
    orders: {
      $set: node
    }
  });
};

const subscribeToOrders = subscribeToMore =>
  subscribeToMore({
    document: ORDERS_SUBSCRIPTION,
    updateQuery: (
      prev,
      {
        subscriptionData: {
          data: {
            ordersUpdated: { mutation, node }
          }
        }
      }
    ) => {
      // console.log('subscribed');
      let newResult = prev;
      if (mutation === 'CREATED') {
        newResult = onAddOrder(prev, node);
      } else if (mutation === 'UPDATED') {
        newResult = onAddOrder(prev, node);
      } else if (mutation === 'DELETED') {
        newResult = onDeleteOrder(prev, node);
      }
      return newResult;
    }
  });
export default compose(
  withOrdersStateQuery,
  withOrdersOrderByUpdating,
  withUpdateOrdersFilter,
  withOrders,
  graphql(PATCH_ORDER, {
    props: ({ mutate }) => ({
      patchOrder: async values => {
        // console.log('mutation start', values);
        await mutate({
          variables: {
            input: values
          }
        });
        // console.log(values, 'mutation called');
      }
    })
  }),
  translate('order')
)(Orders);
