import React, { useEffect } from 'react';
import { compose } from '@gqlapp/core-common';
import { graphql } from 'react-apollo';
import { Button } from 'antd';
import { Icon, Card } from '@gqlapp/look-client-react';
import { translate } from '@gqlapp/i18n-client-react';
import CURRENT_USER_QUERY from '@gqlapp/user-client-react/graphql/CurrentUserQuery.graphql';
import { NavLink } from 'react-router-dom';
import NavItemCart from './NavItemCart.web';

const NavItemWithUser = props => {
  // console.log('props nav', props);
  return (
    <Card
      style={{ width: '100%', minWidth: 'min(360px, 100%)' }}
      title={
        <>
          <Icon type="shopping" />
          {' Cart'}
        </>
      }
      extra={
        <>
          {props.currentUser ? (
            <NavLink to="/checkout-cart">
              <Button type="primary">View Cart</Button>
            </NavLink>
          ) : (
            <NavLink to="/login">
              <Button type="primary">Login</Button>
            </NavLink>
          )}
        </>
      }
    >
      {!props.currentUser ? 'Sign in to add things to cart' : <NavItemCart {...props} />}
    </Card>
  );
};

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
  translate('order')
)(NavItemWithUser);
