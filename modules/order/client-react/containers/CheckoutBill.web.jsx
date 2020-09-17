import React from 'react';
import { graphql } from 'react-apollo';
import update from 'immutability-helper';

import { compose, removeTypename } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { message } from 'antd';

import CURRENT_USER_QUERY from '@gqlapp/user-client-react/graphql/CurrentUserQuery.graphql';
import ADDRESSES_QUERY from '@gqlapp/addresses-client-react/graphql/AddressesQuery.graphql';
// import CURRENT_USER_ADDRESS_QUERY from '@gqlapp/user-client-react/graphql/CurrentUserAddressQuery.graphql';
import ADD_OR_EDIT_ADDRESS from '@gqlapp/addresses-client-react/graphql/AddOrEditAddress.graphql';
import DELETE_ADDRESS from '@gqlapp/addresses-client-react/graphql/DeleteAddress.graphql';
// import EDIT_USER from '@gqlapp/user-client-react/graphql/EditUser.graphql';
import PATCH_ADDRESS from '../graphql/PatchAddress.graphql';
// import CART_QUERY from '../graphql/GetCart.graphql';

import CheckoutBillView from '../components/CheckoutBillView';
import GET_CART_QUERY from '../graphql/GetCartQuery.graphql';

const ORDER = {
  id: 1,
  orderDetails: [
    {
      id: 1,
      thumbnail: 'https://res.cloudinary.com/nodejs-starter-kit/image/upload/v1582033916/ygz3yclqo2qmqewrqket.jpg',
      title: 'Listing 1',
      cost: 322,
      date: 'Wed May 20 2020',
      quantity: 4
    },
    {
      id: 2,
      thumbnail: 'https://res.cloudinary.com/nodejs-starter-kit/image/upload/v1582033916/ygz3yclqo2qmqewrqket.jpg',
      title: 'Listing 2',
      cost: 322,
      date: 'Wed May 20 2020',
      quantity: 3
    }
  ]
  // , delivery: {

  // }
};

// const ADDRESSES = [
//   {
//     id: 5,
//     streetAddress1: 'Room A308, Manas Hostel, IITG',
//     streetAddress2: 'North Guwahati',
//     state: 'Assam',
//     city: 'Guwahati',
//     pinCode: '7810390',
//     mobile: '+91-9085626859',
//   },
//   {
//     id: 3,
//     streetAddress1: 'Room A308, Manas Hostel, IITG',
//     streetAddress2: 'Guwahati, North Guwahati',
//     state: 'Assam',
//     city: 'Guwahati',
//     pinCode: '7810390',
//     mobile: '+91-9085626859',
//   },
// ];

class CheckoutBill extends React.Component {
  constructor(props) {
    super(props);

    this.onSubmit = this.onSubmit.bind(this);
    this.state = {
      addressId: 0
    };
  }

  handleSelect = id => {
    // console.log('addresses id', id);
    this.setState({ addressId: id });
  };

  async onSubmit() {
    const { history, navigation } = this.props;

    // Get Values

    // console.log('Selected address Id', this.state.addressId);

    // console.log('onSubmit Called!');
    //  await this.props.patchAddress(
    //   this.state.addressId === 0 ? this.props.addresses[0].id : this.state.addressId
    // );
    const addressMutation = await this.props
      .patchAddress(this.state.addressId === 0 ? this.props.addresses[0].id : this.state.addressId)
      .catch(e => {
        throw new Error(e);
      });
    // console.log('object', addressMutation);

    // Add Message
    // message.info('Success! Complete Payment.');

    // Redirect
    if (history && addressMutation) {
      return history.push(`/checkout-order/${this.props.getCart.id}`);
    } else {
      message.error('Try again!!');
    }
  }

  render() {
    // console.log('props', this.props);
    return (
      <>
        {/* {this.props.loading ? (
          <Loader />
        ) : ( */}
        <CheckoutBillView
          // order={ORDER}
          // addresses={ADDRESSES}
          btnDisabled={this.state.addressId === 0}
          onSubmit={this.onSubmit}
          onSelect={this.handleSelect}
          {...this.props}
        />
        {/* )} */}
      </>
    );
  }
}

const getAddressCache = (cache, userId) =>
  cache.readQuery({
    query: ADDRESSES_QUERY,
    variables: {
      id: userId
    }
  });

const onAddAddress = (prev, node) => {
  // ignore if duplicate
  if (prev.addresses.some(address => address.id === node.id)) {
    return prev;
  }
  return update(prev, {
    addresses: {
      $set: [...prev.addresses, node]
    }
  });
};
const writePostToCache = (cache, address, userId) =>
  cache.writeQuery({
    query: ADDRESSES_QUERY,
    variables: {
      id: userId
    },
    data: {
      addresses: address,
      __type: 'Address'
    }
  });

export default compose(
  graphql(CURRENT_USER_QUERY, {
    props({ data: { loading, error, currentUser } }) {
      if (error) throw new Error(error);
      return {
        currentUserLoading: loading,
        currentUser
      };
    }
  }),
  graphql(GET_CART_QUERY, {
    props({ data: { loading, error, getCart, subscribeToMore, refetch } }) {
      if (error) {
        throw new Error(error);
      }
      return { cartLoading: loading, getCart, subscribeToMore, refetch };
    }
  }),
  graphql(ADDRESSES_QUERY, {
    options: props => {
      return { variables: { id: props.currentUser && props.currentUser.id } };
    },
    props({ data: { loading, error, addresses } }) {
      if (error) throw new Error(error);
      return { loading, addresses };
    }
  }),
  graphql(ADD_OR_EDIT_ADDRESS, {
    props: ({ mutate, ownProps: { currentUser } }) => ({
      addOrEditAddresses: async values => {
        message.destroy();
        message.loading('Please wait...', 0);
        try {
          values.userId = currentUser && currentUser.id;
          values.pinCode = Number(values.pinCode);
          const input = removeTypename(values);
          const {
            data: { addOrEditAddress }
          } = await mutate({
            variables: {
              input: input
            },
            update: (cache, { data: { addOrEditAddress } }) => {
              const prevAddress = getAddressCache(cache, currentUser && currentUser.id);
              if (prevAddress.addresses) {
                const { addresses } = onAddAddress(prevAddress, addOrEditAddress);
                writePostToCache(cache, addresses, currentUser && currentUser.id);
              }
            }
          });
          message.destroy();
          if (addOrEditAddress) {
            message.success('Address added!!');
          }
        } catch (e) {
          message.destroy();
          message.error("Couldn't perform the action");
          console.error(e);
        }
      }
    })
  }),
  graphql(PATCH_ADDRESS, {
    props: ({ mutate, ownProps: { getCart } }) => ({
      patchAddress: async id => {
        // console.log('mutation start', id);
        const {
          data: { patchAddress }
        } = await mutate({
          variables: {
            cartId: getCart && getCart.id,
            id
          }
        });
        message.destroy();
        return patchAddress && message.success('Address updated') && patchAddress;
      }
    })
  }),
  graphql(DELETE_ADDRESS, {
    props: ({ mutate }) => ({
      deleteAddress: id => {
        mutate({
          variables: { id },
          optimisticResponse: {
            __typename: 'Mutation',
            deleteAddress: {
              id,
              __typename: 'Addresses'
            }
          }
          // ,

          // update: store => {
          //   // Get previous events from cache
          //   const prevEvents = store.readQuery({ query: EVENTS_QUERY });
          //   // Write events to cache

          //   store.writeQuery({
          //     query: EVENTS_QUERY,
          //     data: { events: prevEvents.events.filter(event => event.id !== id), __typename: 'Events' }
          //   });
          // }
        });
        message.error('Address deleted.');
      }
    })
  })
  // graphql(EDIT_USER, {
  //   props: ({ mutate }) => ({
  //     editUser: async input => {
  //       const {
  //         data: { editUser }
  //       } = await mutate({
  //         variables: { input }
  //       });

  //       return editUser;
  //     }
  //   })
  // })
)(translate('order')(CheckoutBill));
