import React, { Component } from 'react';
import { graphql } from 'react-apollo';
import ADD_TO_CART from '@gqlapp/order-client-react/graphql/AddToCart.graphql';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { message, Card, Icon, Statistic, Row, Col, Divider, Typography } from 'antd';
import { Button } from '@gqlapp/look-client-react';
import { compose } from '@gqlapp/core-common';
import { FormError } from '@gqlapp/forms-client-react';

import { IfLoggedIn } from '@gqlapp/user-client-react/containers/Auth';
import CurrencyDisplay from '@gqlapp/currency-client-react/containers/CurrencyDisplay';
import BookmarkComponent from './BookmarkComponent';
import { withToogleListingBookmark } from '../containers/ListingOperations';

const { Meta } = Card;
const { Title, Text } = Typography;

const NewLabel = () => {
  return <div className="listing-card-new-label">New</div>;
};

const DailyDiscount = () => {
  return <div className="listing-card-new-label">New</div>;
};
class RelatedCardComponent extends Component {
  constructor(props) {
    super(props);
    this.carousel = React.createRef();
  }

  handleSubmit = async (listing, redirect) => {
    const { currentUser, history } = this.props;
    // console.log('object', this.props);
    // Call Mutation
    const obj = {
      consumerId: currentUser.id,
      orderDetail: {
        cost: listing.isDailyDeal
          ? parseInt(listing.listingCost.cost - listing.listingCost.cost * (listing.listingCost.dailyDiscount / 100))
          : parseInt(listing.listingCost.cost),
        listingId: listing.id,
        isOrderOptions: listing.isOrderOptions,
        title: listing.title,
        quantity: 1,
        // date:values.date,
        thumbnail: listing.listingImages[0].imageUrl
      }
    };

    try {
      await this.props.addToCart(obj);
    } catch (e) {
      message.error('Failed!');
      console.log(e);
      throw new FormError('Failed!', e);
    }

    // Add Message
    redirect ? history.push('/checkout-cart') : message.success('Success! Complete your Order.');
  };
  bookmarkListing = async (id, userId) => {
    try {
      await this.props.addOrRemoveListingBookmark(id, userId);
    } catch (e) {
      throw Error(e);
    }
  };

  render() {
    // To Do: check if it is not present then set as default value
    const { currentUser, loading, onSubmit, history } = this.props;
    const componentStyle = this.props.componentStyle;
    let listing = this.props.listing;
    if (!listing) {
      listing = this.props.item;
    }

    const listing_id = listing && listing.id;
    const listing_is_new = listing && listing.isNew;
    const isDailyDeal = listing && listing.isDailyDeal;
    const dailyDiscount = listing && listing.listingCost && listing.listingCost.dailyDiscount;
    const listing_img =
      listing && listing.listingImages.length !== 0 && listing.listingImages && listing.listingImages[0].imageUrl;

    const rent_per_day = listing && listing.listingCost && listing.listingCost.cost;

    return (
      <div style={componentStyle} className="listing-card-component-wrapper">
        <IfLoggedIn>
          <BookmarkComponent
            handleBookmark={() => this.bookmarkListing(listing.id, currentUser.id)}
            listing={listing}
            currentUser={currentUser}
          />
        </IfLoggedIn>
        {listing_is_new && <NewLabel />}
        <div align="center" style={{ padding: '20px', zIndex: 1, position: 'absolute', bottom: 0, width: '100%' }}>
          <Button
            block
            onClick={() =>
              !currentUser
                ? history.push(`/login?redirectBack=${history && history.location && history.location.pathname}`)
                : this.handleSubmit(listing, false)
            }
          >
            <Icon type="plus-circle" /> Add to Cart
          </Button>
          <br />
          <br />
          <Button
            type="primary"
            block
            onClick={() =>
              !currentUser
                ? history.push(`/login?redirectBack=${history && history.location && history.location.pathname}`)
                : this.handleSubmit(listing, true)
            }
          >
            <Icon type="shopping" /> Book Now
          </Button>
        </div>
        <Link className="listing-link" to={`/listing-detail/${listing_id}`}>
          <Card
            style={{ width: '100%' }}
            bodyStyle={{ margin: '0px' }}
            hoverable
            cover={
              <div
                style={{
                  overflow: 'hidden',

                  height: '230px',

                  borderRadius: '8px 8px 0px 0px'
                }}
                align="center"
              >
                <img
                  src={listing_img}
                  style={{
                    height: '100%'
                  }}
                />
              </div>
            }
          >
            <Meta
              title={
                <span
                  style={{
                    fontSize: '20px',
                    overflow: 'hidden',
                    lineClamp: 1,
                    display: 'box'
                  }}
                >
                  {listing && listing.title}
                </span>
              }
              description={
                <Row style={{ height: '70px' }}>
                  <Col span={12}>
                    {isDailyDeal ? (
                      <>
                        <CurrencyDisplay
                          style={{ display: 'inline' }}
                          input={(rent_per_day - rent_per_day * (dailyDiscount / 100)).toFixed(2)}
                        />
                        <CurrencyDisplay
                          input={rent_per_day.toFixed(2)}
                          valueStyle={{
                            textDecoration: 'line-through',
                            fontSize: '15px'
                          }}
                        />
                      </>
                    ) : (
                      <CurrencyDisplay input={rent_per_day.toFixed(2)} />
                    )}
                  </Col>
                  {isDailyDeal && (
                    <Col align="right" span={12} style={{}}>
                      <Statistic
                        title=""
                        precision={2}
                        valueStyle={{ color: '#cf1322' }}
                        value={dailyDiscount && dailyDiscount.toFixed(2)}
                        suffix={'%'}
                        prefix={<Icon type="arrow-down" />}
                      />
                    </Col>
                  )}
                </Row>
              }
            />
            <br />
            <br />
            <br />
            <br />
          </Card>
        </Link>
      </div>
    );
  }
}

RelatedCardComponent.propTypes = {
  listing: PropTypes.object.isRequired,
  addOrRemoveListingBookmark: PropTypes.func,
  currentUser: PropTypes.object,
  listingBookmarkStatus: PropTypes.bool
};

export default compose(
  withToogleListingBookmark,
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
  })
)(RelatedCardComponent);
