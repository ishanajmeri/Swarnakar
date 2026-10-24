import React from 'react';
import { message } from 'antd';
import { graphql } from 'react-apollo';
import { FormError } from '@gqlapp/forms-client-react';

import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { withCurrentUser } from '@gqlapp/listing-client-react/containers/ListingOperations';

import ADD_TO_CART from '../graphql/AddToCart.graphql';

import AddTocartCard from '../components/AddTocartCard';

class AddToCart extends React.Component {
  constructor(props) {
    super(props);

    this.onSubmit = this.onSubmit.bind(this);
  }

  onSubmit = async (values, redirect = false) => {
    const {
      history,
      listing: { id: listingId, title, listingCost, isDiscount, isOrderOptions, listingImages },
      navigation,
      currentUser
    } = this.props;

    // if (!currentUser) {
    //   return history.push("/login/");
    // }
    // Get Values
    // console.log(values);
    // console.log('****************', values.addOnPrice);
    // console.log(this.props.listing);
    // Call Mutation

    // The server recomputes cost, title, thumbnail and the size details from
    // the listing, so the values sent for those are ignored.
    const obj = {
      consumerId: currentUser.id,
      orderDetail: {
        cost: isDiscount
          ? parseInt(listingCost.cost - listingCost.cost * (listingCost.dailyDiscount / 100)) + values.addOnPrice
          : parseInt(listingCost.cost) + values.addOnPrice,
        isOrderOptions: isOrderOptions,
        title: title,
        referedBy: values.referedBy,
        listingId: listingId,
        addRingOrPendant: values.addRingOrPendant,
        pooja: values.pooja,
        listingSizeId: values.listingSizeId,
        listingColorId: values.listingColorId,
        labCertificate: values.labCertificate,
        quantity: values.quantity,
        gst: values.gst,
        firm: values.firm,
        // date:values.date,
        thumbnail: listingImages[0].imageUrl
      }
    };

    try {
      await this.props.addToCart(obj);
    } catch (e) {
      // Surface the server's reason, e.g. a size that has just sold out.
      const reason = e.graphQLErrors && e.graphQLErrors.length ? e.graphQLErrors[0].message : 'Failed!';
      message.error(reason);
      console.log(e);
      throw new FormError('Failed!', e);
    }

    // Add Message
    message.success('Success! Complete your Order.');

    // Redirect
    // if (history || navigation) {
    if (history && redirect) {
      return history.push('/checkout-cart/');
    }
    // }
  };

  render() {
    // console.log('props, add to cart', this.props);
    return (
      <>
        <AddTocartCard onSubmit={this.onSubmit} {...this.props} />
      </>
    );
  }
}

export default compose(
  withCurrentUser,
  graphql(ADD_TO_CART, {
    props: ({ mutate }) => ({
      addToCart: async values => {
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
  translate('orders')
)(AddToCart);
