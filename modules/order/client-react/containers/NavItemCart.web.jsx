import React, { useEffect } from 'react';
import { compose } from '@gqlapp/core-common';
import { graphql } from 'react-apollo';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

import { Spin } from '@gqlapp/look-client-react';
import { translate } from '@gqlapp/i18n-client-react';
import update from 'immutability-helper';
import ORDERS_SUBSCRIPTION from '../graphql/OrdersSubscription.graphql';
import GET_CART_QUERY from '../graphql/GetCartQuery.graphql';

const CartList = styled.div`
  margin: -24px;
`;

const CartItems = styled.div`
  max-height: 320px;
  overflow-y: auto;
`;

const CartRow = styled(Link)`
  display: flex;
  align-items: center;
  padding: 12px 24px;
  color: inherit !important;
  border-bottom: 1px solid #f0f0f0;

  &:hover {
    background: #fafafa;
  }
`;

const Thumb = styled.img`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  object-fit: contain;
  border: 1px solid #f0f0f0;
  background: #fff;
`;

const Info = styled.div`
  flex: 1;
  min-width: 0;
  margin-left: 12px;
  line-height: 1.5;
`;

const Title = styled.div`
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Meta = styled.div`
  font-size: 12px;
  color: #8c8c8c;
`;

const LineTotal = styled.div`
  margin-left: 12px;
  font-weight: 600;
  white-space: nowrap;
`;

const Subtotal = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 14px 24px;
  font-size: 15px;
  font-weight: 600;
`;

const formatPrice = value => `₹ ${Number(value || 0).toLocaleString('en-IN')}`;

const NavItemCart = props => {
  useEffect(() => {
    const subscribe = subscribeToOrders(props.subscribeToMore);
    props.refetch();
    return () => subscribe();
  }, []);

  const items = (props.getCart && props.getCart.orderDetails) || [];
  const subtotal = items.reduce((sum, item) => sum + item.cost * item.quantity, 0);

  if (props.cartLoading && items.length === 0) {
    return (
      <div align="center">
        <Spin />
      </div>
    );
  }

  if (items.length === 0) {
    return <h5>No Items in cart</h5>;
  }

  return (
    <CartList className="nav-item-cart-inner-wrapper">
      <CartItems>
        {items.map(item => (
          <CartRow key={item.id} to={`/listing-detail/${item.listingId}`}>
            <Thumb alt={item.title} src={item.thumbnail} />
            <Info>
              <Title title={item.title}>{item.title}</Title>
              {(item.sizeLabel || item.colorName) && (
                <Meta>
                  {[
                    item.sizeLabel && `${item.sizeChartTitle || 'Size'}: ${item.sizeLabel}`,
                    item.colorName && `Colour: ${item.colorName}`
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </Meta>
              )}
              <Meta>
                Qty {item.quantity} × {formatPrice(item.cost)}
              </Meta>
            </Info>
            <LineTotal>{formatPrice(item.cost * item.quantity)}</LineTotal>
          </CartRow>
        ))}
      </CartItems>
      <Subtotal>
        <span>
          Subtotal ({items.length} {items.length === 1 ? 'item' : 'items'})
        </span>
        <span>{formatPrice(subtotal)}</span>
      </Subtotal>
    </CartList>
  );
};


const onAddOrder = (prev, node) => {
  console.log('subscription add', prev, node);
  return update(prev, {
    getCart: {
      $set: node,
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
      }
      return newResult;
    },
  });

export default compose(
  graphql(GET_CART_QUERY, {
    options: props => {
      return {
        variables: { id: Number(props.currentUser && props.currentUser.id) },
      };
    },
    props({ data: { loading, error, getCart, subscribeToMore, refetch } }) {
      if (error) {
        // throw new Error(error);
      }
      return { cartLoading: loading, getCart, subscribeToMore, refetch };
    },
  }),
  translate('order')
)(NavItemCart);
