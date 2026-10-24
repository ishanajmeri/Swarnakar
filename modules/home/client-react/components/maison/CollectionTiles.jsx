import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Spin } from 'antd';
import { compose } from '@gqlapp/core-common';
import { withCategories } from '@gqlapp/category-client-react/containers/CategoryOperations';

/**
 * The collection tiles below the hero, one per category. The catalogue is a
 * single flat tier, so these are the top-level categories themselves.
 */
const CollectionTiles = ({ categories, loading }) => {
  const tiles = (categories || []).filter(category => !category.isHidden).slice(0, 8);

  return (
    <section className="mn-section">
      <div className="mn-section__head">
        <p className="mn-eyebrow">Explore</p>
        <h2 className="mn-display">The Collections</h2>
        <p>Five families of creations, each built on a motif the workshop has returned to for decades.</p>
      </div>

      {loading && (
        <div align="center">
          <Spin />
        </div>
      )}

      {!loading && (
        <div className="mn-tiles">
          {tiles.map(category => (
            <Link
              className="mn-tile"
              key={category.id}
              to={`/category-item/${category.id}/${encodeURIComponent(category.title)}`}
            >
              <img className="mn-tile__img" src={category.cover || category.avatar} alt={category.title} />
              <div className="mn-tile__body">
                <h3 className="mn-tile__title">{category.title}</h3>
                <span className="mn-tile__count">Discover</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

CollectionTiles.propTypes = {
  categories: PropTypes.array,
  loading: PropTypes.bool
};

export default compose(withCategories)(CollectionTiles);
