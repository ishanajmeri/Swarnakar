import React, { Component } from 'react';
import { Icon, Button, Row, Col, Card, Avatar, Divider, Popconfirm, message, Tooltip } from 'antd';
import { graphql } from 'react-apollo';
import { compose } from '@gqlapp/core-common';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { PropTypes } from 'prop-types';

import USER_QUERY from '@gqlapp/user-client-react/graphql/UserQuery.graphql';
import { TotalPrice } from './CheckoutCartView';

const AVATAR = 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png';

const { Meta } = Card;

const OrderTotalDate = styled(Col)`
  margin-top: 13px !important;
  margin-bottom: 2px !important;
`;

const OrderGrey = styled(Col)`
  color: #676767;
  position: relative;
  bottom: 10px;
`;

const Price = styled(Row)`
  height: 100%;
  color: white;
  background-color: #df0303;
`;

const StatusText = styled.div`
  color: ${props => props.status === 'completed' && '#2aa952'};
  color: ${props => props.status === 'initiated' && '#F79E1B'};
  color: ${props => props.status === 'cancelled' && 'red'};
`;

class OrderItemComponent extends Component {
  constructor(props) {
    super(props);
  }
  render() {
    const { order, history, user, loading, currentUser } = this.props;

    return (
      <Link to={`/order-detail/${order.id}`}>
        {!loading && (
          <Card
            // title={<h3>Order Id: {order.id}</h3>}
            style={{
              marginBottom: '24px',
              // width: '400px',
              // , borderRadius: '8px !important'
            }}
            hoverable
            bodyStyle={{
              padding: '0px',
            }}
          >
            <Row
              // gutter={24}
              type="flex"
              //  justify="space-around"
              // align="middle"
            >
              <Col span={24} align="center" style={{ maxHeight: '200px', overflow: 'hidden' }}>
                <img alt="" src={order.orderDetails && order.orderDetails[0].thumbnail} width="100%" />
              </Col>
              <Col span={18}>
                <div
                  style={{
                    padding: '15px',
                    align: 'center',
                    height: '100%',
                    position: 'relative',
                  }}
                >
                  <Col span={24}>
                    <h2>Order Id: {order.id}</h2>
                  </Col>
                  <Col span={12}>
                    <Row type="flex" justify="start">
                      <h3>Items: {order.orderDetails.length}</h3>
                    </Row>
                  </Col>
                  <Col span={12}>
                    <Row type="flex" justify="end">
                      <h3>
                        <StatusText status={order.state.toLowerCase()}>{order.state}</StatusText>
                      </h3>
                    </Row>
                  </Col>
                  {/* <OrderTotalDate span={24}>
                    <h4>
                      <OrderGrey sm={17} xs={24}>
                        <br />
                      </OrderGrey>
                    </h4>
                  </OrderTotalDate> */}
                </div>
              </Col>
              <Col span={6}>
                <Price type="flex" justify="center" align="middle">
                  <span>
                    <strong>
                      &#8377;
                      {TotalPrice(order.orderDetails)}
                    </strong>
                    <br />
                    <span>Total</span>
                  </span>
                </Price>
              </Col>
            </Row>
          </Card>
        )}
      </Link>
    );
  }
}

OrderItemComponent.propTypes = {
  order: PropTypes.object,
  currentUser: PropTypes.object,
  deleteProduct: PropTypes.func,
  user: PropTypes.object,
  history: PropTypes.object,
  loading: PropTypes.bool,
};

export default compose()(OrderItemComponent);
//   graphql(USER_QUERY, {
//     options: props => {
//       let id = 0;
//       id = props.order ? props.order.userId : id;
//       return {
//         variables: { id: id },
//       };
//     },
//     props({ data: { loading, error, user } }) {
//       if (error) throw new Error(error);
//       return { loading, user };
//     },
//   })
