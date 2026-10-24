import React from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'react-apollo';
import { NavLink } from 'react-router-dom';
import { Spin } from 'antd';
import { compose } from '@gqlapp/core-common';
import { UrlMethod } from '@gqlapp/core-client-react';

import CATEGORY_NAV_LISTINGS from '../graphql/CategoryNavListings.graphql';

const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
});

/**
 * The panel shown when a navbar category is hovered: the first few creations in
 * that category, then a link through to the full listing. It replaces the
 * sub-category list the menu used to show.
 */
const CategoryNavListings = ({ category, listings, loading }) => {
  const edges = (listings && listings.edges) || [];
  const categoryUrl = `/category-item/${category.id}/${UrlMethod(category.title)}`;

  return (
    <div className="nav-panel">
      {loading && (
        <div align="center" className="nav-panel__loading">
          <Spin />
        </div>
      )}

      {!loading && edges.length === 0 && <p className="nav-panel__empty">Nothing in this collection yet.</p>}

      {!loading && edges.length > 0 && (
        <div className="nav-panel__grid">
          {edges.map(({ node }) => {
            const image = node.listingImages && node.listingImages[0];
            const cost = node.listingCost && node.listingCost.cost;

            return (
              <NavLink className="nav-card" key={node.id} to={`/listing-detail/${node.id}`}>
                <div className="nav-card__frame">{image && <img src={image.imageUrl} alt={node.title} />}</div>
                <span className="nav-card__title">{node.title}</span>
                {typeof cost === 'number' && <span className="nav-card__price">{priceFormatter.format(cost)}</span>}
              </NavLink>
            );
          })}
        </div>
      )}

      <NavLink className="nav-panel__all" to={categoryUrl}>
        {listings && listings.totalCount
          ? `View all ${listings.totalCount} in ${category.title}`
          : `View all in ${category.title}`}
      </NavLink>
    </div>
  );
};

CategoryNavListings.propTypes = {
  category: PropTypes.object.isRequired,
  listings: PropTypes.object,
  loading: PropTypes.bool
};

export default compose(
  graphql(CATEGORY_NAV_LISTINGS, {
    options: ({ category }) => ({
      variables: { limit: 5, after: 0, filter: { category: category.title } }
    }),
    // A failed navbar query should not take the page down with it, so the error
    // is swallowed and the panel simply renders empty.
    props: ({ data: { loading, listings } }) => ({ loading, listings })
  })
)(CategoryNavListings);
