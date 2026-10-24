import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Button, Select, Slider } from 'antd';

const { Option } = Select;

// Each sort option is stored as the listings query's orderBy column and order.
// An empty column keeps the server's default order, newest first.
const SORT_OPTIONS = [
  { value: '', label: 'Recommended', orderBy: { column: '', order: '' } },
  { value: 'price-asc', label: 'Price: Low to High', orderBy: { column: 'listing_cost.cost', order: 'asc' } },
  { value: 'price-desc', label: 'Price: High to Low', orderBy: { column: 'listing_cost.cost', order: 'desc' } },
  { value: 'name-asc', label: 'Name: A to Z', orderBy: { column: 'listing.title', order: 'asc' } }
];

const sortValueOf = orderBy => {
  const match = SORT_OPTIONS.find(
    option => orderBy && option.orderBy.column === orderBy.column && option.orderBy.order === orderBy.order
  );
  return match ? match.value : '';
};

const formatPrice = value => `₹${Math.round(value).toLocaleString('en-IN')}`;

/**
 * The category page's filter bar: a price range and a sort order. A price of
 * 0 at either end means that end is not filtered.
 */
const CategoryPageListingsFilter = ({ filter, orderBy, onCostChange, onOrderBy, listings }) => {
  const rangeValues = (listings && listings.rangeValues) || {};
  const min = Math.floor(rangeValues.minCost || 0);
  const max = Math.ceil(rangeValues.maxCost || 0);
  const lower = filter.lowerCost || min;
  const upper = filter.upperCost || max;

  // The slider moves freely and only filters once released.
  const [range, setRange] = useState([lower, upper]);
  useEffect(() => setRange([lower, upper]), [lower, upper]);

  const applyRange = ([from, to]) => onCostChange(from <= min ? 0 : from, to >= max ? 0 : to);
  const isPriceFiltered = Boolean(filter.lowerCost || filter.upperCost);

  const onSortChange = value => {
    const option = SORT_OPTIONS.find(item => item.value === value);
    onOrderBy(option.orderBy);
  };

  return (
    <div className="category-filter">
      <div className="category-filter__group category-filter__group--price">
        <span className="category-filter__label">Price</span>
        {max > min && (
          <div className="category-filter__slider">
            <Slider
              range
              min={min}
              max={max}
              value={range}
              tipFormatter={formatPrice}
              onChange={setRange}
              onAfterChange={applyRange}
            />
          </div>
        )}
        <span className="category-filter__range">{`${formatPrice(range[0])} – ${formatPrice(range[1])}`}</span>
        {isPriceFiltered && (
          <Button type="link" size="small" onClick={() => onCostChange(0, 0)}>
            Clear
          </Button>
        )}
      </div>
      <div className="category-filter__group category-filter__group--sort">
        <span className="category-filter__label">Sort by</span>
        <Select value={sortValueOf(orderBy)} onChange={onSortChange} style={{ width: 200 }}>
          {SORT_OPTIONS.map(option => (
            <Option key={option.value} value={option.value}>
              {option.label}
            </Option>
          ))}
        </Select>
      </div>
    </div>
  );
};

CategoryPageListingsFilter.propTypes = {
  filter: PropTypes.object.isRequired,
  orderBy: PropTypes.object,
  onCostChange: PropTypes.func.isRequired,
  onOrderBy: PropTypes.func.isRequired,
  listings: PropTypes.object
};

export default CategoryPageListingsFilter;
