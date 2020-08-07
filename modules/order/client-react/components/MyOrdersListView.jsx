import React, { Component } from 'react';
import Helmet from 'react-helmet';
import PropTypes from 'prop-types';
import { List, Spin, Row, Col, Button, Empty, Icon, Divider } from 'antd';

import { PageLayout } from '@gqlapp/look-client-react';

import settings from '../../../../settings';
import OrderCardComponent from './OrderItemComponent';
import SuggestedListComponent from './SuggestedListComponent';

const ButtonGroup = Button.Group;

const ALL = '';
const MYLISTING = 'Completed';
const MYORDERS = 'Initiated';
const CANCELLED = 'Cancelled';

class MyListingsView extends Component {
  state = {
    status: this.props.filter.state,
  };

  FilterItems(e) {
    this.setState({ status: e });
    this.props.onStateChange(e.toUpperCase());
  }

  classNamesgroup(e) {
    if (this.state.status === e.toUpperCase()) {
      return 'primary';
    } else {
      return '';
    }
  }
  render() {
    const { userOrders, loading, deleteListing, history, currentUser } = this.props;
    const { status } = this.state;

    const renderFunc = (key, item) => <OrderCardComponent key={key} order={item} />;
    const RenderOrders = () => (
      <div>
        <SuggestedListComponent items={userOrders} {...this.props} renderFunc={renderFunc} />
      </div>
    );
    return (
      <>
        <Helmet
          title={`${settings.app.name} - My Listings`}
          meta={[
            {
              name: 'description',
              content: `${settings.app.name} - My Listings)}`,
            },
          ]}
        />
        {/* {loading && !orders ? (
          <Spin />
        ) : ( */}
        <>
          <Row>
            <Col md={{ span: 10 }} sm={{ span: 7 }} xs={{ span: 24 }}>
              <h2 className="MyListHead">My Orders</h2>
              <br />
            </Col>
            <Col md={{ span: 14 }} sm={{ span: 17 }} xs={{ span: 24 }}>
              <ButtonGroup className="width100">
                <Button onClick={() => this.FilterItems(ALL)} type={this.classNamesgroup(ALL)}>
                  <Icon type="appstore" />
                  {`${ALL === '' && 'ALL'}`}
                </Button>
                <Button onClick={() => this.FilterItems(MYLISTING)} type={this.classNamesgroup(MYLISTING)}>
                  <Icon type="hdd" />
                  {`${MYLISTING} `}
                </Button>
                <Button onClick={() => this.FilterItems(MYORDERS)} type={this.classNamesgroup(MYORDERS)}>
                  <Icon type="shop" />
                  {`${MYORDERS} `}
                </Button>
                <Button onClick={() => this.FilterItems(CANCELLED)} type={this.classNamesgroup(CANCELLED)}>
                  <Icon type="delete" />
                  {`${CANCELLED} `}
                </Button>
              </ButtonGroup>
            </Col>
          </Row>
          {loading ? (
            <div align="center">
              <Spin />
            </div>
          ) : userOrders && userOrders.totalCount > 0 ? (
            <RenderOrders />
          ) : (
            <Empty />
          )}
        </>
        {/* )} */}
      </>
    );
  }
}

MyListingsView.propTypes = {
  orders: PropTypes.array,
  loading: PropTypes.bool,
  deleteListing: PropTypes.func,
  currentUser: PropTypes.object,
  history: PropTypes.object,
};

export default MyListingsView;
