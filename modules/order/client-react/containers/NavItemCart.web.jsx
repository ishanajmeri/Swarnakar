import React, { useEffect } from "react";
import { compose } from "@gqlapp/core-common";
import { graphql } from "react-apollo";
import { Button } from "antd";
import { NavLink } from "react-router-dom";

import { Row, Col, Card, SlickCarousel, Spin } from "@gqlapp/look-client-react";
import { translate } from "@gqlapp/i18n-client-react";
import update from "immutability-helper";
import ORDERS_SUBSCRIPTION from "../graphql/OrdersSubscription.graphql";
import GET_CART_QUERY from "../graphql/GetCartQuery.graphql";
import CartItemComponent from "../components/CartItemComponent";
const NavItemCart = (props) => {
  useEffect(() => {
    console.log("use effect", props.subscribeToMore);
    const subscribe = subscribeToOrders(props.subscribeToMore);
    props.refetch();
    return () => subscribe();
  });

  const itemLength =
    props.getCart &&
    props.getCart.orderDetails &&
    props.getCart.orderDetails.length;
  const carouselSettings = (itemLength) => {
    return {
      className: "slider variable-width",
      variableWidth: true,
      autoplay: false,
      easing: 1000,
      // infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      swipeToSlide: true,

      arrows: true,
      dots: false,
    };
  };
  return (
    <div className="nav-item-cart-inner-wrapper">
      {props.cartLoading && (
        <div align="center">
          <Spin />
        </div>
      )}
      {props.getCart &&
        props.getCart.orderDetails &&
        props.getCart.orderDetails.length !== 0 ? (
          <SlickCarousel
            Compo={CartItemComponent}
            settings={carouselSettings(itemLength)}
            data={props.getCart.orderDetails}
            height={"420px"}
            // node={true}
            itemName={"item"}
            componentProps={{
              mobile: true,
              inner: true,
            }}
            componentStyle= {{ margin: "0px", width: "300px" }}
          />
        ): <h5>No Items in cart</h5>}
        {}
    </div>
  );
};

const onAddOrder = (prev, node) => {
  console.log("subscription add", prev, node);
  return update(prev, {
    getCart: {
      $set: node,
    },
  });
};

const onDeleteOrder = (prev, node) => {
  console.log("subscription deleted");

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

const subscribeToOrders = (subscribeToMore) =>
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
      console.log("subscribed");
      let newResult = prev;
      if (mutation === "CREATED") {
        newResult = onAddOrder(prev, node);
      } else if (mutation === "UPDATED") {
        newResult = onAddOrder(prev, node);
      } else if (mutation === "DELETED") {
        newResult = onDeleteOrder(prev, node);
      }
      return newResult;
    },
  });

export default compose(
  graphql(GET_CART_QUERY, {
    options: (props) => {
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
  translate("order")
)(NavItemCart);
