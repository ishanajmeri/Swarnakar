import React, { useEffect } from 'react';
import { message } from 'antd';
import { compose } from '@gqlapp/core-common';
import { graphql } from 'react-apollo';
import update from 'immutability-helper';

// import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';

// import ORDER_TRACK_QUERY from '../graphql/OrderTrackQuery.graphql';
import CURRENT_USER_QUERY from '@gqlapp/user-client-react/graphql/CurrentUserQuery.graphql';
import PATCH_ORDER from '../graphql/PatchOrder.graphql';
import GET_CART_QUERY from '../graphql/GetCartQuery.graphql';
import ORDERS_SUBSCRIPTION from '../graphql/OrdersSubscription.graphql';

import CheckoutOrderView from '../components/CheckoutOrderView';

const ORDER = {
  id: 1,
  orderDetails: [
    {
      id: 1,
      thumbnail: 'https://res.cloudinary.com/nodejs-starter-kit/image/upload/v1582033916/ygz3yclqo2qmqewrqket.jpg',
      title: 'Listing 1',
      cost: 322,
      date: 'Wed May 20 2020',
      quantity: 4,
    },
    {
      id: 2,
      thumbnail: 'https://res.cloudinary.com/nodejs-starter-kit/image/upload/v1582033916/ygz3yclqo2qmqewrqket.jpg',
      title: 'Listing 2',
      cost: 322,
      date: 'Wed May 20 2020',
      quantity: 3,
    },
  ],
  // , delivery: {

  // }
};
const ADDRESSES = [
  {
    id: 5,
    streetAddress1: 'Room A308, Manas Hostel, IITG',
    streetAddress2: 'North Guwahati',
    state: 'Assam',
    city: 'Guwahati',
    pinCode: '7810390',
    mobile: '+91-9085626859',
  },
  {
    id: 3,
    streetAddress1: 'Room A308, Manas Hostel, IITG',
    streetAddress2: 'Guwahati, North Guwahati',
    state: 'Assam',
    city: 'Guwahati',
    pinCode: '7810390',
    mobile: '+91-9085626859',
  },
];

const CheckoutOrder = props => {
  const { subscribeToMore, refetch } = props;

  useEffect(() => {
    const subscribe = subscribeToOrders(subscribeToMore);
    console.log('use effect', subscribe);
    refetch();
    return () => subscribe();
  });

  const { history, navigation } = props;
  const onSubmit = async () => {
    console.log('submit pressed!');
    console.log('props.getCart');
    try {
      await props.patchOrder({ id: props.getCart.id, state: 'INITIATED' });
    } catch (e) {
      message.error('Failed!');
      console.log(e);
      // throw new FormError('Failed!', e);
    }

    // Redirect
    if (history) {
      return history.push('/my-orders/');
    }
    if (navigation) {
      return navigation.goBack();
    }
  };

  console.log('props', props);
  if (props.loading) {
    return <div>Loading.......................</div>;
  }
  return (
    <CheckoutOrderView
      // addresses={ADDRESSES}
      onSubmit={onSubmit}
      // order={ORDER}
      {...props}
    />
  );
};

const onAddOrder = (prev, node) => {
  console.log('subscription add', prev, node);
  // ignore if duplicate
  // if (prev.blogs.some(item => node.id === item.id)) {
  //   return prev;
  // }
  return update(prev, {
    getCart: {
      orderDetails: {
        $push: [node],
      },
    },
  });
};

const onAddressUpdate = (prev, node) => {
  console.log('subscription address', prev, node);
  // ignore if duplicate
  // if (prev.blogs.some(item => node.id === item.id)) {
  //   return prev;
  // }
  return update(prev, {
    getCart: {
      $set: [node],
    },
  });
};

const onDeleteOrder = (prev, node) => {
  console.log('subscription deleted');

  // ignore if not found
  if (prev.id !== node.id) {
    return prev;
  }

  return update(prev, {
    getCart: {
      $set: node,
    },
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
            ordersUpdated: { mutation, node },
          },
        },
      }
    ) => {
      console.log('subscribed');
      let newResult = prev;
      if (mutation === 'CREATED') {
        newResult = onAddOrder(prev, node);
      } else if (mutation === 'UPDATED') {
        newResult = onAddOrder(prev, node);
      } else if (mutation === 'DELETED') {
        newResult = onDeleteOrder(prev, node);
      } else if (mutation === 'ADDRESS_UPDATED') {
        newResult = onAddressUpdate(prev, node);
      }
      return newResult;
    },
  });

export default compose(
  graphql(CURRENT_USER_QUERY, {
    props({ data: { loading, error, currentUser } }) {
      if (error) throw new Error(error);
      return { currentUserLoading: loading, currentUser };
    },
  }),
  graphql(GET_CART_QUERY, {
    props({ data: { loading, error, getCart, subscribeToMore, refetch } }) {
      if (error) {
        throw new Error(error);
      }
      return { cartLoading: loading, getCart, subscribeToMore, refetch };
    },
  }),
  // graphql(ORDER_TRACK_QUERY, {
  //   options: props => {
  //     return {
  //       variables: { id: parseInt(props.match.params.id) }
  //     };
  //   },
  //   props({ data: { loading, error, order } }) {
  //     if (error) throw new Error(error);
  //     return { loading, order };
  //   }
  // })
  graphql(PATCH_ORDER, {
    props: ({ mutate }) => ({
      patchOrder: async values => {
        console.log('mutation start', values);
        await mutate({
          variables: {
            input: values,
          },
        });
        console.log(values, 'mutation called');
      },
    }),
  })
)(CheckoutOrder);
