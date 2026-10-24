import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Spin } from 'antd';
import { graphql } from 'react-apollo';
import { compose } from '@gqlapp/core-common';
import LISTINGS_QUERY from '@gqlapp/listing-client-react/graphql/ListingsQuery.graphql';

const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
});

const formatPrice = value => (typeof value === 'number' ? priceFormatter.format(value) : null);

const ProductCard = ({ listing }) => {
  const image = listing.listingImages && listing.listingImages[0];
  const cost = listing.listingCost && listing.listingCost.cost;
  const discount = listing.listingCost && listing.listingCost.dailyDiscount;
  const info = listing.listingInfo || {};

  // `dailyDiscount` is a percentage off the listed cost.
  const payable = discount ? cost - (cost * discount) / 100 : cost;

  return (
    <Link className="mn-card" to={`/listing-detail/${listing.id}`}>
      <div className="mn-card__frame">
        {image && <img className="mn-card__img" src={image.imageUrl} alt={listing.title} />}
        {listing.isNew && <span className="mn-card__flag">New</span>}
      </div>
      <h3 className="mn-card__title">{listing.title}</h3>
      <p className="mn-card__meta">
        {[info.color, info.weightInCaret ? `${info.weightInCaret} ct` : null].filter(Boolean).join(' · ')}
      </p>
      <div className="mn-card__price">
        {formatPrice(payable)}
        {discount ? <span className="mn-card__was">{formatPrice(cost)}</span> : null}
      </div>
    </Link>
  );
};

ProductCard.propTypes = {
  listing: PropTypes.object.isRequired
};

/**
 * A horizontally scrolling rail of creations. Used for both the featured and
 * the new-arrival sections, which differ only by the filter passed to the
 * listings query.
 */
const ProductRail = ({ eyebrow, title, intro, listings, loading, tone }) => {
  const edges = (listings && listings.edges) || [];

  return (
    <section className={`mn-section${tone === 'sand' ? ' mn-section--sand' : ''}`}>
      <div className="mn-section__head">
        <p className="mn-eyebrow">{eyebrow}</p>
        <h2 className="mn-display">{title}</h2>
        {intro && <p>{intro}</p>}
      </div>

      {loading ? (
        <div align="center">
          <Spin />
        </div>
      ) : (
        <div className="mn-rail">
          <div className="mn-rail__track">
            {edges.map(({ node }) => (
              <ProductCard key={node.id} listing={node} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

ProductRail.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  intro: PropTypes.string,
  tone: PropTypes.string,
  listings: PropTypes.object,
  loading: PropTypes.bool
};

/**
 * Queried here rather than through `withFeaturedListings`, which forces
 * `network-only`. Apollo skips network-only queries when server rendering, so
 * the rail would have shipped as an empty spinner in the server-rendered HTML.
 */
const withRailListings = Component =>
  graphql(LISTINGS_QUERY, {
    options: ({ filter, limit }) => ({
      variables: { limit: limit || 10, after: 0, filter }
    }),
    props: ({ data: { loading, error, listings } }) => {
      if (error) throw new Error(error);
      return { loading, listings };
    }
  })(Component);

export default compose(withRailListings)(ProductRail);
