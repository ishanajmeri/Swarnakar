import React, { useEffect } from "react";
import { compose } from "@gqlapp/core-common";
import { graphql } from "react-apollo";
import { Button } from "antd";
import { Card } from "@gqlapp/look-client-react";
import { translate } from "@gqlapp/i18n-client-react";
import CURRENT_USER_QUERY from "@gqlapp/user-client-react/graphql/CurrentUserQuery.graphql";
import NavItemCart from "./NavItemCart.web";

const NavItemWithUser = (props) => {
  console.log("props nav", props);
  return (
    <Card
      style={{ minWidth: "300px" }}
      title={"Cart"}
      extra={
        <>
          {props.currentUser ? (
            <Button href="/checkout-cart" type="primary">
              View Cart
            </Button>
          ) : (
            <Button href="/login" type="primary">
              Login
            </Button>
          )}
        </>
      }
    >
      {!props.currentUser ? (
        "Sign in to add things to cart"
      ) : (
        <NavItemCart {...props} />
      )}
    </Card>
  );
};

export default compose(
  graphql(CURRENT_USER_QUERY, {
    props({ data: { loading, error, currentUser } }) {
      if (error) throw new Error(error);
      return {
        currentUserLoading: loading,
        currentUser,
      };
    },
  }),
  translate("order")
)(NavItemWithUser);
