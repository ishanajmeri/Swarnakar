import React from "react";
import { Row, Col, Button, Card, Divider } from "antd";

import CartItemComponent from "./CartItemComponent";
import { TotalPrice } from "./CheckoutCartView";

export default class OrderCardComponent extends React.Component {
  getTotalRent() {
    console.log(this.props);
    var rent = 0;
    const cartItems = this.props.cartItems
      ? this.props.cartItems
      : this.props.getCart &&
        this.props.getCart.event.length !== 0 &&
        this.props.getCart.event;
    for (var item in cartItems) {
      rent += item.rentPerDay * (item.startDate - item.endDate);
    }
    return rent;
  }
  render() {
    const SubmitButton = this.props.SubmitButton;
    const getCart = this.props.getCart;
    return (
      <Card align="left">
        <h3 className="OrderHead">Order Status</h3>
        {getCart &&
          getCart.orderDetails &&
          getCart.orderDetails.length !== 0 &&
          getCart.orderDetails.map((item, key) => (
            <>
              <CartItemComponent inner={true} key={key} item={item} />
              <Divider />
            </>
          ))}

        <h3 className="OrderHead">Cart Summary</h3>
        {this.props.paid === true ? (
          <h5 className="lightText">
            Total rent amount{" "}
            <strong className="rightfloat">
              &#8377;
              {TotalPrice(getCart.orderDetails)}
            </strong>
          </h5>
        ) : (
          <h4 className="rentAmount">
            Total amount{" "}
            <strong className="colorFloat">
              &#8377;
              {TotalPrice(
                getCart &&
                  getCart.orderDetails.length !== 0 &&
                  getCart.orderDetails
              )}
            </strong>
          </h4>
        )}
        {getCart.paid === true ? (
          <h4 className="lightText">
            You paid{" "}
            <strong className="colorFloat">
              {" "}
              &#8377; {TotalPrice(getCart)}
            </strong>
            <h6 className="PaidMethodColor">
              {this.props.product.youPaid.method}
            </h6>
          </h4>
        ) : null}
        <br />
        <div align="right">
          {this.props.showBtn &&
            (SubmitButton ? (
              <SubmitButton />
            ) : (
              <Button type="primary" onClick={this.props.onSubmit} size="large">
                {this.props.buttonText}
              </Button>
            ))}
        </div>
      </Card>
    );
  }
}
