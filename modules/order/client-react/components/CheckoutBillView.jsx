import React from 'react';
import { Row, Col, Card, Spin } from 'antd';
import Helmet from 'react-helmet';
import PropTypes from 'prop-types';
import { FieldArray, withFormik } from 'formik';
import { PageLayout } from '@gqlapp/look-client-react';
import RenderAddress from '@gqlapp/addresses-client-react/components/RenderAddresses';
// import { RenderAddress } from '@gqlapp/look-client-react';

import settings from '../../../../settings';
import EventCardComponent from './CheckoutCardComponent';
import CheckoutStepsComponent from './CheckoutStepsComponent';

const renderMetaData = () => (
  <Helmet
    title={`${settings.app.name} - Bill`}
    meta={[{ name: 'description', content: `${settings.app.name} - ${'meta'}` }]}
  />
);

class CheckoutBillView extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      product: {
        days: 4,
        date: {
          start: "04 Jan'19",
          end: "07 Jan'19"
        },
        refund: 5000,
        totalRent: 1300
      },
      mobile: !this.props.loading && this.props.currentUser && this.props.currentUser.mobile,
      userAddresses:
        !this.props.loading &&
        this.props.currentUser &&
        this.props.currentUser.profile &&
        this.props.currentUser.profile.addresses &&
        this.props.currentUser.profile.addresses.length !== 0
          ? this.props.currentUser.profile.addresses
          : null
    };
  }

  render() {
    // const addresses = this.getAddresses();
    const { t, values, onSelect, order, btnDisabled, deleteAddress, loading } = this.props;
    // const {
    //   addresses,
    // : address
    // } = values;
    // const addresses = [...address];
    const getCart = !this.props.loading && this.props.getCart;

    return (
      <PageLayout>
        {renderMetaData()}
        {/* {console.log('props', this.props)} */}
        <div className="checkoutDiv">
          <Row type="flex" style={{ alignContent: 'center' }} gutter={24}>
            <Col lg={{ span: 24, offset: 0 }} xs={{ span: 24, offset: 0 }} align="center">
              <CheckoutStepsComponent step={1} />
            </Col>
            {!loading ? (
              <>
                <Col lg={{ span: 12, offset: 0 }} xs={{ span: 24, offset: 0 }}>
                  {this.props.addresses && (
                    <Card style={{ height: '100%' }}>
                      <h3 className="billingAddress">Shipping Address</h3>
                      <hr />
                      <h4>Select the address you want the order to be delivered at:</h4>
                      <FieldArray
                        name="addresses"
                        render={arrayHelpers => (
                          <RenderAddress
                            name="addresses"
                            addresses={values.addresses}
                            arrayHelpers={arrayHelpers}
                            label="addresses"
                            t={t}
                            handleDeleteAddress={deleteAddress}
                            onSubmit={this.props.addOrEditAddresses}
                            isSelectable={true}
                            onSelect={onSelect}
                          />
                        )}
                      />
                    </Card>
                  )}
                </Col>
                <Col lg={{ span: 12, offset: 0 }} xs={{ span: 24, offset: 0 }}>
                  {getCart && (
                    <EventCardComponent
                      onSubmit={() => {
                        this.props.onSubmit();
                      }}
                      getCart={getCart}
                      btnDisabled={btnDisabled}
                      showBtn={true}
                      paid={false}
                      buttonText={'Continue'}
                    />
                  )}
                </Col>
              </>
            ) : (
              <div align="center">
                <Spin />
              </div>
            )}
          </Row>
        </div>
        <div />
      </PageLayout>
    );
  }
}

CheckoutBillView.propTypes = {
  product: PropTypes.object,
  currentUser: PropTypes.object,
  addOrEditAddresses: PropTypes.func,
  values: PropTypes.object,
  onSubmit: PropTypes.func,
  loading: PropTypes.bool,
  t: PropTypes.func,
  onSelect: PropTypes.func,
  getCart: PropTypes.object
};

const CheckoutBillWithFormik = withFormik({
  enableReinitialize: true,
  mapPropsToValues: values => {
    const addresses = values && values.addresses;

    function getAddresses(address) {
      return {
        id: address.id || null,
        streetAddress1: address.streetAddress1,
        streetAddress2: address.streetAddress2,
        city: address.city,
        state: address.state,
        pinCode: address.pinCode
      };
    }

    return {
      addresses: addresses && addresses.length !== 0 ? addresses.map(getAddresses) : []
    };
  },
  async handleSubmit(values, { props: { onSubmit } }) {
    // console.log('values', values);
    // onSubmit();
  },
  displayName: 'CheckoutBill ' // helps with React DevTools
});

export default CheckoutBillWithFormik(CheckoutBillView);
