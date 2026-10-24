import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { compose } from '@gqlapp/core-common';
import { IfLoggedIn } from '@gqlapp/user-client-react/containers/Auth';

import BookmarkComponent from './BookmarkComponent';
import { withToogleListingBookmark } from '../containers/ListingOperations';

const amountFormatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

// Prices read as "INR 219,000" rather than a symbol with decimals, so the
// figures line up down a grid of cards.
const formatPrice = value => `INR ${amountFormatter.format(value)}`;

/**
 * Product card: image over a neutral ground, wishlist heart, then the name,
 * the price and a single link through to the piece.
 */
class RelatedCardComponent extends Component {
  state = { imageIndex: 0 };

  bookmarkListing = async (id, userId) => {
    try {
      await this.props.addOrRemoveListingBookmark(id, userId);
    } catch (e) {
      throw Error(e);
    }
  };

  render() {
    const { currentUser, componentStyle } = this.props;
    const listing = this.props.listing || this.props.item;

    if (!listing) {
      return null;
    }

    const images = listing.listingImages || [];
    const image = images[Math.min(this.state.imageIndex, images.length - 1)];
    const cost = listing.listingCost && listing.listingCost.cost;
    const discount = listing.listingCost && listing.listingCost.dailyDiscount;
    const payable = listing.isDailyDeal && discount ? cost - (cost * discount) / 100 : cost;
    const detailUrl = `/listing-detail/${listing.id}`;

    return (
      <article className="pcard" style={componentStyle}>
        <div className="pcard__frame">
          <Link to={detailUrl}>{image && <img className="pcard__img" src={image.imageUrl} alt={listing.title} />}</Link>
          <IfLoggedIn>
            <BookmarkComponent
              handleBookmark={() => this.bookmarkListing(listing.id, currentUser && currentUser.id)}
              listing={listing}
              currentUser={currentUser}
            />
          </IfLoggedIn>
          {listing.isNew && <span className="pcard__flag">New</span>}
        </div>

        {images.length > 1 && (
          <div className="pcard__indicators">
            {images.map((img, index) => (
              <button
                key={img.id || index}
                type="button"
                aria-label={`Show image ${index + 1} of ${images.length}`}
                className={`pcard__indicator${index === this.state.imageIndex ? ' is-active' : ''}`}
                onMouseEnter={() => this.setState({ imageIndex: index })}
                onFocus={() => this.setState({ imageIndex: index })}
                onClick={event => {
                  event.preventDefault();
                  this.setState({ imageIndex: index });
                }}
              />
            ))}
          </div>
        )}

        <Link className="pcard__body" to={detailUrl}>
          <h3 className="pcard__title">{listing.title}</h3>
          {typeof cost === 'number' && (
            <p className="pcard__price">
              {formatPrice(payable)}
              {payable !== cost && <span className="pcard__was">{formatPrice(cost)}</span>}
            </p>
          )}
        </Link>

        <Link className="pcard__cta" to={detailUrl}>
          Discover
        </Link>
      </article>
    );
  }
}

RelatedCardComponent.propTypes = {
  listing: PropTypes.object,
  item: PropTypes.object,
  addOrRemoveListingBookmark: PropTypes.func,
  currentUser: PropTypes.object,
  componentStyle: PropTypes.object
};

export default compose(withToogleListingBookmark)(RelatedCardComponent);
