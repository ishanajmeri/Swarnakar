import React from 'react';
import { PageLayout } from '@gqlapp/look-client-react';
// import { TranslateFunction } from "@gqlapp/i18n-client-react";
import { Row, Col, message } from 'antd';

import AddressView from '@gqlapp/addresses-client-react/components/AddressView';

import CheckoutStepsComponent from './CheckoutStepsComponent';
import CheckoutCardComponent from './CheckoutCardComponent';
import OrderTrackCardComponent from './OrderTrackCardComponent';

const OrderDetailsView = props => {
  const { order } = props;
  return (
    <PageLayout>
      <div className="checkoutDiv">
        <Row gutter={24}>
          <Col lg={{ span: 22, offset: 1 }} md={{ span: 22, offset: 1 }} xs={{ span: 24, offset: 0 }}>
            <Row gutter={24}>
              <Col lg={{ span: 10, offset: 0 }} xs={{ span: 24, offset: 0 }} className="margin20">
                <Row>
                  {props.order && props.order.address && (
                    <>
                      <OrderTrackCardComponent
                        orderStatus={props.order.state}
                        // status={state.status}
                        // completed={state.completed}
                      />
                      <Col lg={{ span: 12, offset: 0 }} sm={{ span: 24, offset: 0 }} xs={{ span: 24, offset: 0 }}>
                        <AddressView addresses={props.order.address} addressId={props.order.address.id} />
                      </Col>
                    </>
                  )}
                </Row>
              </Col>
              <Col lg={{ span: 14, offset: 0 }} xs={{ span: 24, offset: 0 }} className="marginT20">
                {props.order && (
                  <CheckoutCardComponent
                    onSubmit={props.onSubmit}
                    getCart={props.order}
                    // product={state.product}
                    showBtn={false}
                    paid={true}
                    buttonText={'View All Orders'}
                  />
                )}
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default OrderDetailsView;
